// Verify signed Purpose Source licence records offline.
//
//     dotnet run -- jwks.json licence-record.jws [more.jws ...]
//
// Needs .NET 10 or later and no package. It reads the files it is given and nothing else: no
// network, no clock. SignedRecord.Verify, in SignedRecord.cs, is the method to copy.
using System.Text;
using System.Text.Json;
using PurposeSource.Examples;

if (args.Length < 2)
{
    Console.Error.WriteLine("usage: VerifyRecord jwks.json licence-record.jws [more.jws ...]");
    return 2;
}

JsonDocument keySet;
string[] tokens;
try
{
    keySet = JsonDocument.Parse(File.ReadAllBytes(args[0]));
    if (keySet.RootElement.ValueKind != JsonValueKind.Object)
    {
        throw new JsonException("the key set is not a JSON object");
    }

    tokens = [.. args.Skip(1).Select(path => Encoding.Latin1.GetString(File.ReadAllBytes(path)))];
}
catch (Exception error) when (error is IOException or UnauthorizedAccessException or JsonException)
{
    Console.Error.WriteLine($"cannot read: {error.Message}");
    return 2;
}

// Bytes, not text: the record is printed exactly as it was signed, whatever the console's encoding.
using var output = new BufferedStream(Console.OpenStandardOutput());
var status = 0;
for (var i = 0; i < tokens.Length; i++)
{
    var path = args[i + 1];
    var verdict = SignedRecord.Verify(tokens[i], keySet.RootElement);
    output.Write(Encoding.UTF8.GetBytes($"{(verdict.Verified ? "verified" : "REFUSED")}\t{verdict.Code}\t{path}"));
    if (verdict.Payload is { } payload)
    {
        output.Write("\t"u8);
        output.Write(payload);
    }
    else
    {
        status = 1;
    }

    output.Write("\n"u8);
    if (verdict.Code == "key_compromised_before")
    {
        Console.Error.WriteLine($"warning: {path}: its signing key is published as compromised, and whoever holds such a key can");
        Console.Error.WriteLine("backdate a record: check the transparency log and the key's incident lists");
    }
}

return status;
