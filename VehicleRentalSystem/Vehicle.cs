
namespace VehicleRentalSystem;

public class Vehicle
{
    // Constant fields
    public const decimal GST_RATE = 18m;
    public const int MAX_RENTAL_DAYS = 30;

    // Static fields shared by all vehicles
    public static string companyName = "ABC Vehicle Rentals";
    public static int totalVehicles = 0;
    public static int totalBookings = 0;
    public static decimal totalRevenue = 0m;

    private static int nextVehicleId = 100;

    // Instance fields
    protected int vehicleId;
    protected string vehicleName;
    protected string registrationNumber;
    protected decimal rentalPricePerDay;
    protected bool isAvailable;

    // Readonly field
    public readonly DateTime registrationDate;

    // Auto-implemented properties
    public string VehicleColor { get; set; } = "Not specified";

    // Read-only property
    public int VehicleId
    {
        get { return vehicleId; }
    }

    // Vehicle name property
    public string VehicleName
    {
        get { return vehicleName; }
        set { vehicleName = value; }
    }

    // Read-write property with validation
    public decimal RentalPricePerDay
    {
        get { return rentalPricePerDay; }
        set
        {
            if (value <= 0)
            {
                Console.WriteLine("Rental price must be greater than zero.");
            }
            else
            {
                rentalPricePerDay = value;
            }
        }
    }

    // Init-only property
    public string RegistrationNumber
    {
        get { return registrationNumber; }
        init { registrationNumber = value; }
    }

    public bool IsAvailable
    {
        get { return isAvailable; }
        protected set { isAvailable = value; }
    }

    public int RentalDays { get; set; } = 1;

    // Computed properties
    public decimal TotalRentalAmount =>
        RentalPricePerDay * RentalDays;

    public decimal GSTAmount =>
        TotalRentalAmount * GST_RATE / 100m;

    // Static constructor
    static Vehicle()
    {
        companyName = "ABC Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0m;

        Console.WriteLine("Vehicle class initialized.");
    }

    // Parameterless constructor
    public Vehicle() : this(GenerateVehicleId(), "Unknown Vehicle", 500m)
    {
        Console.WriteLine("Parameterless Vehicle constructor executed.");
    }

    // Two-parameter constructor
    public Vehicle(int vehicleId, string vehicleName)
        : this(vehicleId, vehicleName, 500m)
    {
        Console.WriteLine("Two-parameter Vehicle constructor executed.");
    }

    // Parameterized constructor
  public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
{
    this.vehicleId = vehicleId;
    this.vehicleName = vehicleName;
    this.rentalPricePerDay = rentalPricePerDay;

    this.registrationNumber = "REG-" + vehicleId;
}

    // Copy constructor
    public Vehicle(Vehicle existingVehicle)
        : this(GenerateVehicleId(),
               existingVehicle.VehicleName,
               existingVehicle.RentalPricePerDay)
    {
        VehicleColor = existingVehicle.VehicleColor;
        RegistrationNumber = "COPY-" + VehicleId;

        Console.WriteLine("Copy constructor executed.");
    }

    // Generate unique vehicle IDs for default and copied vehicles
    public static int GenerateVehicleId()
    {
        return nextVehicleId++;
    }

    // Static methods
    public static void DisplayCompanyDetails()
    {
        Console.WriteLine("\nCompany: " + companyName);
        Console.WriteLine("GST Rate: " + GST_RATE + "%");
        Console.WriteLine("Maximum Rental Days: " + MAX_RENTAL_DAYS);
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine("\n----- Company Statistics -----");
        Console.WriteLine("Total Vehicles: " + totalVehicles);
        Console.WriteLine("Total Bookings: " + totalBookings);
        Console.WriteLine("Total Revenue: Rs. " + totalRevenue);
    }

    public static decimal CalculateGST(decimal amount)
    {
        return amount * GST_RATE / 100m;
    }

    public static bool ValidateRentalDays(int days)
    {
        return days >= 1 && days <= MAX_RENTAL_DAYS;
    }

    // Non-static methods
    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("\nVehicle ID: " + VehicleId);
        Console.WriteLine("Vehicle Name: " + VehicleName);
        Console.WriteLine("Registration Number: " + RegistrationNumber);
        Console.WriteLine("Rental Price/Day: Rs. " + RentalPricePerDay);
        Console.WriteLine("Vehicle Color: " + VehicleColor);
        Console.WriteLine("Registration Date: " + registrationDate);
        Console.WriteLine("Availability: " +
            (IsAvailable ? "Available" : "Rented"));
    }

    public virtual bool RentVehicle()
    {
        if (!IsAvailable)
        {
            Console.WriteLine("Vehicle is already rented.");
            return false;
        }

        IsAvailable = false;
        return true;
    }

    public void ReturnVehicle()
    {
        IsAvailable = true;
    }

    public virtual decimal CalculateRental(int days)
    {
        return RentalPricePerDay * days;
    }

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    // out parameter demonstration
    public static void CalculateRentalBill(
        decimal price,
        int days,
        out decimal baseAmount,
        out decimal gst,
        out decimal finalAmount)
    {
        baseAmount = price * days;
        gst = CalculateGST(baseAmount);
        finalAmount = baseAmount + gst;
    }

    // in parameter demonstration
    public static void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine("Rental Price: Rs. " + price);

        // price = 1000m; // Not allowed: in parameter is read-only
    }

    // params parameter demonstration
    public static decimal CalculateTotalAdditionalCharges(
        params decimal[] charges)
    {
        decimal total = 0m;

        foreach (decimal charge in charges)
        {
            total += charge;
        }

        return total;
    }
}
