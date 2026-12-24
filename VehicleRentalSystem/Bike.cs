
namespace VehicleRentalSystem;

public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(
        int vehicleId,
        string vehicleName,
        decimal rentalPricePerDay,
        int engineCapacity,
        bool helmetAvailable,
        decimal mileage)
        : base(vehicleId, vehicleName, rentalPricePerDay)
    {
        EngineCapacity = engineCapacity;
        HelmetAvailable = helmetAvailable;
        Mileage = mileage;
    }

    public override decimal CalculateRental(int days)
    {
        decimal baseAmount = base.CalculateRental(days);
        decimal helmetCharge = 100m;

        return baseAmount + helmetCharge;
    }

    public override void DisplayVehicleDetails()
    {
        Console.WriteLine("\n========== BIKE DETAILS ==========");

        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type: Bike");
        Console.WriteLine("Engine Capacity: " + EngineCapacity + " CC");
        Console.WriteLine("Helmet Available: " +
            (HelmetAvailable ? "Yes" : "No"));
        Console.WriteLine("Mileage: " + Mileage + " km/l");
        Console.WriteLine("Helmet Charge: Rs. 100");
    }
}
