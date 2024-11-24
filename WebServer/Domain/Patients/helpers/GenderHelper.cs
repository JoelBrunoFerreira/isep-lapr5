using System;

namespace WebServer.Domain.Patients
{
    public static class GenderHelper
    {
        public static Genders GetGender(string gender)
        {
            // Try to parse the Gender string to the enum type
            if (Enum.TryParse(gender, true, out Genders parsedGender) && Enum.IsDefined(typeof(Genders), parsedGender))
            {
                return parsedGender;
            }
            
            // Throw an exception if parsing fails or the value is not defined in the enum
            throw new ArgumentException($"Invalid gender value provided: {gender}");
        }
    }
}
