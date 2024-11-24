using System;

namespace WebServer.Domain.Patients
{
    public static class NameHelper
    {
        public static string GetFirstName(string fullName)
        {
            ValidateFullName(fullName);

            string[] nameParts = fullName.Trim().Split(' ');
            return nameParts[0];
        }

        public static string GetLastName(string fullName)
        {
            ValidateFullName(fullName);

            string[] nameParts = fullName.Trim().Split(' ');
            return nameParts[nameParts.Length - 1];
        }

        // Validation logic for ensuring a full name has at least two parts
        private static void ValidateFullName(string fullName)
        {
            if (string.IsNullOrWhiteSpace(fullName) || fullName.Trim().Split(' ').Length < 2)
            {
                throw new ArgumentException("Please provide a valid full name. (min 2 names)");
            }
        }
    }
}
