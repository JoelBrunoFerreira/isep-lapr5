namespace WebServer.Domain.Patients
{
    public static class MedicalRecordNumberGenerator
    {

        // Generate a new MedicalRecordNumber (YYYYMMNNNNNN)
        public static string Generate(int sequenceNumber)
        {
            string year = DateTime.Now.Year.ToString();
            string month = DateTime.Now.Month.ToString("D2");
            string sequentialPart = sequenceNumber.ToString("D6"); // Ensure it's a 6-digit number

            // Return the new Medical Record Number in the format YYYYMMNNNNNN
            return $"{year}{month}{sequentialPart}";
        }
    }
}
