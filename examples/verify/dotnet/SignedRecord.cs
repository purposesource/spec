using System.Buffers.Text;
using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace PurposeSource.Examples;

/// <summary>
/// The answer on one signed record. Its codes are the published ones: <c>x-psn.keyVerdict</c> in
/// schemas/jwks.v1.json, plus <c>token_malformed</c> and <c>signature_invalid</c>.
/// </summary>
/// <param name="Verified">Whether the record may be read.</param>
/// <param name="Code">Why.</param>
/// <param name="Payload">
/// The exact bytes that were signed. Null on every refusal: nobody reads a record that did not verify.
/// </param>
public sealed record Verdict(bool Verified, string Code, byte[]? Payload = null);

/// <summary>Verifies a signed licence record offline: no network, no clock. This is the file to copy.</summary>
public static partial class SignedRecord
{
    // The claim that says when a token was signed, by its header's `typ`. A licence record has no `typ`.
    private const string SignedAtWithoutTyp = "generatedAt";

    private static readonly Dictionary<string, string> SignedAt = new(StringComparer.Ordinal)
    {
        ["application/psn-cert+jws"] = "iat",
        ["application/psn-ct-checkpoint+jws"] = "asOf",
        ["psn-vesting+jws"] = "generatedAt",
    };

    /// <summary>The verdict on one signed record, as it was downloaded, against a published key set.</summary>
    /// <exception cref="ArgumentException">The key set is not a JSON object, which says nothing about the record.</exception>
    public static Verdict Verify(string token, JsonElement keySet)
    {
        if (keySet.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException("The key set is not a JSON object.", nameof(keySet));
        }

        try
        {
            return Check(token, keySet);
        }
        catch (RefusedException refused)
        {
            return new Verdict(false, refused.Code);
        }
        catch (InvalidOperationException)
        {
            // System.Text.Json reads no string from an escape that is half of a surrogate pair.
            return new Verdict(false, "token_malformed");
        }
    }

    private static Verdict Check(string token, JsonElement keySet)
    {
        token = token.Trim(' ', '\t', '\r', '\n'); // a published record ends with a line break
        if (!Compact().IsMatch(token))
        {
            throw new RefusedException("token_malformed");
        }

        var segments = token.Split('.');
        var (header, _) = JsonObject(segments[0]);
        var (payload, signedBytes) = JsonObject(segments[1]);
        var signature = Decode(segments[2]) ?? throw new RefusedException("token_malformed");
        if (header.TryGetProperty("crit", out _))
        {
            // RFC 7515 section 4.1.11: an extension this code does not know.
            throw new RefusedException("token_malformed");
        }

        // 1. The header names exactly one published key, and that key is an ES256 key.
        var kid = Text(header, "kid");
        if (string.IsNullOrEmpty(kid))
        {
            throw new RefusedException("kid_missing");
        }

        var entries = keySet.TryGetProperty("keys", out var keys) && keys.ValueKind == JsonValueKind.Array
            ? keys.EnumerateArray().Where(k => k.ValueKind == JsonValueKind.Object && Text(k, "kid") == kid).ToArray()
            : [];
        if (entries.Length != 1)
        {
            throw new RefusedException(entries.Length == 0 ? "kid_unknown" : "kid_ambiguous");
        }

        if (Text(header, "alg") != "ES256")
        {
            // Never let the token choose the algorithm.
            throw new RefusedException("alg_unsupported");
        }

        using var key = PublicKey(entries[0]);

        // 2. The key could sign at the instant the token states.
        var code = KeyVerdict(entries[0], kid, header, payload);

        // 3. The signature is that key's, over the text exactly as it was received.
        var signedText = Encoding.ASCII.GetBytes($"{segments[0]}.{segments[1]}");
        if (signature.Length != 64
            || !key.VerifyData(signedText, signature, HashAlgorithmName.SHA256, DSASignatureFormat.IeeeP1363FixedFieldConcatenation))
        {
            throw new RefusedException("signature_invalid");
        }

        return new Verdict(true, code, signedBytes);
    }

    private static string KeyVerdict(JsonElement key, string kid, JsonElement header, JsonElement payload)
    {
        var hasWindow = key.TryGetProperty("psn:validityWindow", out var window);
        if (!key.TryGetProperty("psn:status", out _))
        {
            return !hasWindow && TestKid().IsMatch(kid) ? "key_test_unmanaged" : throw new RefusedException("key_status_missing");
        }

        var status = Text(key, "psn:status");
        if (status is not ("active" or "retired" or "compromised" or "pending"))
        {
            throw new RefusedException("key_status_unknown");
        }

        if (!hasWindow || window.ValueKind != JsonValueKind.Object)
        {
            throw new RefusedException("key_window_missing");
        }

        var notBefore = Instant(window, "notBefore");
        var notAfter = Instant(window, "notAfter");
        var openEnded = !window.TryGetProperty("notAfter", out var end) || end.ValueKind == JsonValueKind.Null;
        if (notBefore is null || (!openEnded && (notAfter is null || notAfter <= notBefore)))
        {
            throw new RefusedException("key_window_malformed");
        }

        if (openEnded && status is "retired" or "compromised")
        {
            throw new RefusedException(status == "retired" ? "retired_key_open_window" : "compromise_instant_missing");
        }

        var signedAt = SigningInstant(header, payload);
        if (signedAt < notBefore)
        {
            throw new RefusedException("signed_before_window");
        }

        if (status == "pending")
        {
            throw new RefusedException("key_pending");
        }

        if (!openEnded && signedAt >= notAfter)
        {
            throw new RefusedException(status == "compromised" ? "signed_after_compromise" : "signed_after_window");
        }

        return status switch
        {
            "active" => "key_active",
            "retired" => "key_retired",
            _ => "key_compromised_before",
        };
    }

    private static DateTimeOffset SigningInstant(JsonElement header, JsonElement payload)
    {
        var claim = SignedAtWithoutTyp;
        if (header.TryGetProperty("typ", out _) && !SignedAt.TryGetValue(Text(header, "typ") ?? "", out claim))
        {
            throw new RefusedException("typ_unknown");
        }

        if (claim != "iat")
        {
            return Instant(payload, claim) ?? throw new RefusedException("signed_at_missing");
        }

        // Seconds since 1970, up to the year 9999.
        return payload.TryGetProperty(claim, out var iat)
            && iat.ValueKind == JsonValueKind.Number
            && iat.TryGetDouble(out var seconds)
            && seconds is >= 0 and < 253402300800
            ? DateTimeOffset.UnixEpoch.AddSeconds(seconds)
            : throw new RefusedException("signed_at_missing");
    }

    /// <summary>An RFC 3339 instant with its offset, or null. A time without an offset is no instant.</summary>
    private static DateTimeOffset? Instant(JsonElement parent, string name) =>
        Text(parent, name) is { } text
        && Rfc3339().IsMatch(text)
        && DateTimeOffset.TryParse(text, CultureInfo.InvariantCulture, DateTimeStyles.None, out var instant)
            ? instant
            : null;

    private static ECDsa PublicKey(JsonElement key)
    {
        var x = Decode(Text(key, "x") ?? "");
        var y = Decode(Text(key, "y") ?? "");
        if (Text(key, "kty") != "EC" || Text(key, "crv") != "P-256" || Text(key, "alg") != "ES256" || Text(key, "use") != "sig"
            || x is not { Length: 32 } || y is not { Length: 32 })
        {
            throw new RefusedException("key_unusable");
        }

        try
        {
            // Refuses a point that is not on the curve: Windows says so with the second of the two exceptions below.
            return ECDsa.Create(new ECParameters { Curve = ECCurve.NamedCurves.nistP256, Q = new ECPoint { X = x, Y = y } });
        }
        catch (Exception error) when (error is CryptographicException or PlatformNotSupportedException)
        {
            throw new RefusedException("key_unusable");
        }
    }

    /// <summary>
    /// Strict base64url, or null. The decoder also takes padding and white space, so another spelling
    /// of the same bytes is refused by writing them back.
    /// </summary>
    private static byte[]? Decode(string segment)
    {
        try
        {
            var data = Base64Url.DecodeFromChars(segment);
            return Base64Url.EncodeToString(data) == segment ? data : null;
        }
        catch (FormatException)
        {
            return null;
        }
    }

    private static (JsonElement Value, byte[] Bytes) JsonObject(string segment)
    {
        try
        {
            if (Decode(segment) is { } bytes)
            {
                using var document = JsonDocument.Parse(bytes);
                if (document.RootElement.ValueKind == JsonValueKind.Object)
                {
                    return (document.RootElement.Clone(), bytes);
                }
            }
        }
        catch (JsonException)
        {
            // Not JSON: refused below.
        }

        throw new RefusedException("token_malformed");
    }

    private static string? Text(JsonElement parent, string name) =>
        parent.TryGetProperty(name, out var value) && value.ValueKind == JsonValueKind.String ? value.GetString() : null;

    [GeneratedRegex(@"\A[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\z")]
    private static partial Regex Compact();

    [GeneratedRegex(@"\A[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})\z")]
    private static partial Regex Rfc3339();

    [GeneratedRegex(@"\Apsn-(dev|sandbox)-")]
    private static partial Regex TestKid();

    private sealed class RefusedException(string code) : Exception(code)
    {
        public string Code { get; } = code;
    }
}
