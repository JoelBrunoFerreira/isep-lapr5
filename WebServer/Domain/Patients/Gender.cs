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
            if (Enum.TryParse(gender, true, out Genders parsedGender))
            {
                return parsedGender;
            }
            throw new ArgumentException($"Invalid gender value: {gender}");
        }
    }
