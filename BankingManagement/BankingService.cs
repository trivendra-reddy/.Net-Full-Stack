
namespace BankingManagement;

public class BankingService
{
    private readonly List<BankAccount> accounts = new();

    private static int nextAccountNumber = 1001;

    public BankAccount CreateAccount(string name, double initialBalance)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Name cannot be empty.");

        if (initialBalance < BankAccount.MinimumBalance)
            throw new ArgumentException("Minimum opening balance is Rs. 500.");

        BankAccount account = new BankAccount(
            nextAccountNumber++, name.Trim(), initialBalance);

        accounts.Add(account);

        return account;
    }

    public BankAccount? FindAccount(int accountNumber)
    {
        return accounts.FirstOrDefault(
            a => a.AccountNumber == accountNumber);
    }

    public bool Deposit(int accountNumber, double amount)
    {
        BankAccount? account = FindAccount(accountNumber);

        if (account == null || amount <= 0)
            return false;

        account.Deposit(amount);
        return true;
    }

    public bool Withdraw(int accountNumber, double amount)
    {
        BankAccount? account = FindAccount(accountNumber);

        if (account == null)
            return false;

        return account.Withdraw(amount);
    }

    public bool Transfer(int fromNumber, int toNumber, double amount)
    {
        if (fromNumber == toNumber || amount <= 0)
            return false;

        BankAccount? sender = FindAccount(fromNumber);
        BankAccount? receiver = FindAccount(toNumber);

        if (sender == null || receiver == null)
            return false;

        if (sender.Balance - amount < BankAccount.MinimumBalance)
            return false;

        sender.DeductForTransfer(amount);
        receiver.ReceiveTransfer(amount);

        return true;
    }

    public void DisplayAllAccounts()
    {
        if (accounts.Count == 0)
        {
            Console.WriteLine("No accounts available.");
            return;
        }

        foreach (BankAccount account in accounts)
        {
            account.DisplayAccountDetails();
        }
    }

    public void DisplayStatistics()
    {
        Console.WriteLine("\n----- Bank Statistics -----");
        Console.WriteLine($"Total accounts: {accounts.Count}");

        double total = accounts.Sum(a => a.Balance);

        Console.WriteLine($"Total balance: Rs. {total:F2}");

        double average = accounts.Count == 0
            ? 0
            : total / accounts.Count;

        Console.WriteLine($"Average balance: Rs. {average:F2}");
    }
}
