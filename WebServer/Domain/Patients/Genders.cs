namespace WebServer.Domain.Patients;

public enum Genders
{
    Male,
    Female,
    Other
}

public static class GenderHelper
{
    public static Genders GetGender(string gender)
    {
        // Try to parse the Gender string to the enum type
        if (Enum.TryParse(gender, true, out Genders parsedGender))
        {
            return parsedGender;
        }
        // Throw an exception if parsing fails
        throw new ArgumentException($"Invalid gender value provided: {gender}");
    }
}
