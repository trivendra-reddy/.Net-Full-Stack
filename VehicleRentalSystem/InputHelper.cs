
namespace VehicleRentalSystem;

public static class InputHelper
{
    public static string ReadText(string message)
    {
        while (true)
        {
            Console.Write(message);

            string? value = Console.ReadLine();

            if (!string.IsNullOrWhiteSpace(value))
                return value.Trim();

            Console.WriteLine("Input cannot be empty.");
        }
    }

    public static int ReadInt(string message)
    {
        while (true)
        {
            Console.Write(message);

            string? input = Console.ReadLine();

            if (int.TryParse(input, out int result))
                return result;

            Console.WriteLine("Enter a valid whole number.");
        }
    }

    public static decimal ReadDecimal(string message)
    {
        while (true)
        {
            Console.Write(message);

            string? input = Console.ReadLine();

            if (decimal.TryParse(input, out decimal result))
                return result;

            Console.WriteLine("Enter a valid amount.");
        }
    }

    public static bool ReadYesNo(string message)
    {
        while (true)
        {
            string value = ReadText(message).ToLowerInvariant();

            if (value == "yes" || value == "y")
                return true;

            if (value == "no" || value == "n")
                return false;

            Console.WriteLine("Enter yes or no.");
        }
    }
}
