
namespace BankingManagement;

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

            Console.WriteLine("Please enter a valid whole number.");
        }
    }

    public static double ReadDouble(string message)
    {
        while (true)
        {
            Console.Write(message);

            string? input = Console.ReadLine();

            if (double.TryParse(input, out double result)
                && double.IsFinite(result))
                return result;

            Console.WriteLine("Please enter a valid number.");
        }
    }

    // Demonstrates the out keyword
    public static bool TryReadAmount(
        string message, out double amount)
    {
        Console.Write(message);

        string? input = Console.ReadLine();

        return double.TryParse(input, out amount)
            && double.IsFinite(amount);
    }

    // Demonstrates the ref keyword
    public static void IncreaseCounter(ref int counter)
    {
        counter++;
    }
}
