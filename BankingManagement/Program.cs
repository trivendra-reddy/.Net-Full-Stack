
using BankingManagement;

BankingService bank = new BankingService();

bool running = true;

int operationCount = 0;

Console.WriteLine("==================================");
Console.WriteLine("       ABC BANK MANAGEMENT");
Console.WriteLine("==================================");

do
{
    Console.WriteLine("\n========== MAIN MENU ==========");
    Console.WriteLine("1.  Create Account");
    Console.WriteLine("2.  Deposit Money");
    Console.WriteLine("3.  Withdraw Money");
    Console.WriteLine("4.  Check Balance");
    Console.WriteLine("5.  Display Account Details");
    Console.WriteLine("6.  Display All Accounts");
    Console.WriteLine("7.  Transaction History");
    Console.WriteLine("8.  Transfer Money");
    Console.WriteLine("9.  Calculate Compound Interest");
    Console.WriteLine("10. Bank Statistics");
    Console.WriteLine("11. Exit");
    Console.WriteLine("===============================");

    int choice = InputHelper.ReadInt("Enter your choice: ");

    switch (choice)
    {
        case 1:
        {
            Console.WriteLine("\n--- Create Account ---");

            string name = InputHelper.ReadText(
                "Enter account holder name: ");

            double amount = InputHelper.ReadDouble(
                "Enter opening balance: Rs. ");

            try
            {
                BankAccount account = bank.CreateAccount(name, amount);

                Console.WriteLine("\nAccount created successfully!");
                Console.WriteLine(
                    $"Your account number is: {account.AccountNumber}");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine(ex.Message);
            }

            break;
        }

        case 2:
        {
            Console.WriteLine("\n--- Deposit Money ---");

            int number = InputHelper.ReadInt("Account number: ");

            double amount = InputHelper.ReadDouble(
                "Deposit amount: Rs. ");

            if (bank.Deposit(number, amount))
                Console.WriteLine("Deposit successful.");
            else
                Console.WriteLine("Invalid account or deposit amount.");

            break;
        }

        case 3:
        {
            Console.WriteLine("\n--- Withdraw Money ---");

            int number = InputHelper.ReadInt("Account number: ");

            double amount = InputHelper.ReadDouble(
                "Withdrawal amount: Rs. ");

            if (bank.Withdraw(number, amount))
                Console.WriteLine("Withdrawal successful.");
            else
                Console.WriteLine(
                    "Withdrawal failed. Check account, amount, or minimum balance.");

            break;
        }

        case 4:
        {
            int number = InputHelper.ReadInt("Account number: ");

            BankAccount? account = bank.FindAccount(number);

            if (account != null)
                account.CheckBalance();
            else
                Console.WriteLine("Account not found.");

            break;
        }

        case 5:
        {
            int number = InputHelper.ReadInt("Account number: ");

            BankAccount? account = bank.FindAccount(number);

            if (account != null)
                account.DisplayAccountDetails();
            else
                Console.WriteLine("Account not found.");

            break;
        }

        case 6:
        {
            Console.WriteLine("\n--- All Bank Accounts ---");
            bank.DisplayAllAccounts();

            break;
        }

        case 7:
        {
            int number = InputHelper.ReadInt("Account number: ");

            BankAccount? account = bank.FindAccount(number);

            if (account != null)
                account.DisplayTransactions();
            else
                Console.WriteLine("Account not found.");

            break;
        }

        case 8:
        {
            Console.WriteLine("\n--- Transfer Money ---");

            int from = InputHelper.ReadInt(
                "Sender account number: ");

            int to = InputHelper.ReadInt(
                "Receiver account number: ");

            double amount = InputHelper.ReadDouble(
                "Transfer amount: Rs. ");

            if (bank.Transfer(from, to, amount))
                Console.WriteLine("Transfer completed successfully.");
            else
                Console.WriteLine(
                    "Transfer failed. Verify both accounts, amount, and balance.");

            break;
        }

        case 9:
        {
            Console.WriteLine("\n--- Compound Interest Calculator ---");

            int number = InputHelper.ReadInt("Account number: ");

            BankAccount? account = bank.FindAccount(number);

            if (account == null)
            {
                Console.WriteLine("Account not found.");
                break;
            }

            double rate = InputHelper.ReadDouble(
                "Annual interest rate (%): ");

            int years = InputHelper.ReadInt(
                "Number of years: ");

            if (rate < 0 || years < 0)
            {
                Console.WriteLine("Rate and years cannot be negative.");
                break;
            }

            double interest = account.CalculateCompoundInterest(
                rate, years);

            Console.WriteLine(
                $"Estimated compound interest: Rs. {interest:F2}");

            Console.WriteLine(
                $"Estimated final amount: Rs. {account.Balance + interest:F2}");

            break;
        }

        case 10:
        {
            bank.DisplayStatistics();
            break;
        }

        case 11:
        {
            running = false;
            Console.WriteLine("Thank you for using ABC Bank!");
            break;
        }

        default:
        {
            Console.WriteLine("Invalid choice. Please select 1 to 11.");
            break;
        }
    }

    if (choice >= 1 && choice <= 10)
    {
        InputHelper.IncreaseCounter(ref operationCount);
    }

} while (running);

Console.WriteLine(
    $"Total menu operations selected: {operationCount}");
