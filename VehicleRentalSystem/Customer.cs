
namespace VehicleRentalSystem;

public class Customer
{
    public string CustomerName { get; set; }
    public string CustomerEmail { get; set; }
    public string PhoneNumber { get; set; }

    public int Age { get; set; }
    public string City { get; set; }

    // Write-only property
    private string customerPin = "";

    public string CustomerPin
    {
        set
        {
            if (value.Length == 4 &&
                value.All(char.IsDigit))
            {
                customerPin = value;
            }
            else
            {
                Console.WriteLine(
                    "PIN must contain exactly four digits.");
            }
        }
    }

    public Customer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        CustomerName = customerName;
        CustomerEmail = email;
        PhoneNumber = phoneNumber;
        Age = age;
        City = city;
    }

    public void DisplayCustomerDetails()
    {
        Console.WriteLine("\n----- Customer Details -----");
        Console.WriteLine("Name: " + CustomerName);
        Console.WriteLine("Email: " + CustomerEmail);
        Console.WriteLine("Phone: " + PhoneNumber);
        Console.WriteLine("Age: " + Age);
        Console.WriteLine("City: " + City);

        // PIN is deliberately not displayed.
    }
}
