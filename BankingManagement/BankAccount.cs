
namespace BankingManagement;

public class BankAccount
{
    public const double MinimumBalance = 500;

    public static string BankName = "ABC Bank";

    public readonly DateTime CreatedDate;

    public int AccountNumber { get; private set; }
    public string AccountHolder { get; private set; }
    public double Balance { get; private set; }

    private readonly List<string> transactions = new();

    public BankAccount(int accountNumber, string accountHolder, double initialBalance)
    {
        AccountNumber = accountNumber;
        AccountHolder = accountHolder;
        Balance = initialBalance;
        CreatedDate = DateTime.Now;

        transactions.Add(
            $"{DateTime.Now}: Account opened with Rs. {initialBalance:F2}");
    }

    public void Deposit(double amount)
    {
        if (amount <= 0)
            return;

        Balance += amount;

        transactions.Add(
            $"{DateTime.Now}: Deposited Rs. {amount:F2}");
    }

    public bool Withdraw(double amount)
    {
        if (amount <= 0 || Balance - amount < MinimumBalance)
            return false;

        Balance -= amount;

        transactions.Add(
            $"{DateTime.Now}: Withdrawn Rs. {amount:F2}");

        return true;
    }

    public void DeductForTransfer(double amount)
    {
        Balance -= amount;

        transactions.Add(
            $"{DateTime.Now}: Transferred Rs. {amount:F2}");
    }

    public void ReceiveTransfer(double amount)
    {
        Balance += amount;

        transactions.Add(
            $"{DateTime.Now}: Received Rs. {amount:F2}");
    }

    public void CheckBalance()
    {
        Console.WriteLine($"Available balance: Rs. {Balance:F2}");
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("\n----- Account Details -----");
        Console.WriteLine($"Bank: {BankName}");
        Console.WriteLine($"Account Number: {AccountNumber}");
        Console.WriteLine($"Account Holder: {AccountHolder}");
        Console.WriteLine($"Balance: Rs. {Balance:F2}");
        Console.WriteLine($"Created Date: {CreatedDate}");
    }

    public void DisplayTransactions()
    {
        Console.WriteLine("\n----- Transaction History -----");

        if (transactions.Count == 0)
        {
            Console.WriteLine("No transactions found.");
            return;
        }

        foreach (string transaction in transactions)
        {
            Console.WriteLine(transaction);
        }
    }

    public double CalculateCompoundInterest(
        double annualRate, int years)
    {
        if (annualRate < 0 || years < 0)
            return 0;

        return Balance * Math.Pow(
            1 + annualRate / 100, years) - Balance;
    }
}
