namespace WebServer.Domain.Patients;
public static class GenderHelper
{
    public static Genders GetGender(string gender)
    {
             
        // Try to parse the Gender string to the enum type
        if (Enum.TryParse(gender, true, out Genders parsedGender))
        {
            // Check if the parsedGender is a valid enum value
            if (Enum.IsDefined(typeof(Genders), parsedGender))
            {
                return parsedGender;
            }
        }
        
        // Throw an exception if parsing fails or the value is not defined in the enum
        throw new ArgumentException($"Please provide a valid gender! (Male, Female, Other)");
    }
}