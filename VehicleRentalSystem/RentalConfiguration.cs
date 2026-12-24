
namespace VehicleRentalSystem;

public class RentalConfiguration
{
    public decimal DefaultGST { get; private set; }
    public int MaximumRentalDays { get; private set; }

    private RentalConfiguration()
    {
        DefaultGST = 18m;
        MaximumRentalDays = 30;
    }

    public static RentalConfiguration Create()
    {
        return new RentalConfiguration();
    }

    public void DisplayConfiguration()
    {
        Console.WriteLine("GST: " + DefaultGST + "%");
        Console.WriteLine("Maximum Rental Days: " +
                          MaximumRentalDays);
    }
}
