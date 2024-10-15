namespace WebServer.Domain.Patients;
public static class NameHelper
{
    public static string GetFirstName(string fullName)
    {
        if (string.IsNullOrWhiteSpace(fullName))
        {
            throw new ArgumentException("Full name cannot be null or empty.");
        }

        string[] nameParts = fullName.Trim().Split(' ');
        return nameParts[0];
    }
    public static string GetLastName(string fullName)
    {
        if (string.IsNullOrWhiteSpace(fullName))
        {
            throw new ArgumentException("Full name cannot be null or empty.");
        }

        string[] nameParts = fullName.Trim().Split(' ');

        if (nameParts.Length == 1)
        {
            throw new ArgumentException("Full name cannot have one name only.");
        }
        return nameParts[nameParts.Length - 1];
    }
}