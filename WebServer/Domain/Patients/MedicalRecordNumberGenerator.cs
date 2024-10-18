namespace WebServer.Domain.Patients;
public static class MedicalRecordNumberGenerator
{
    private static int sequenceNumber = 3;

    public static string Generate()
    {
        string year = DateTime.Now.Year.ToString();
        string month = DateTime.Now.Month.ToString("D2");
        _sequenceNumber++;
        string sequentialPart = _sequenceNumber.ToString("D6");

        return $"{year}{month}{sequentialPart}";
    }
}