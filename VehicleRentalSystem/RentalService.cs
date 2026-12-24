
namespace VehicleRentalSystem;

public class RentalService
{
    private readonly List<Vehicle> vehicles = new();
    private readonly List<Customer> customers = new();
    private readonly List<Rental> rentals = new();

    private int nextBookingId = 1001;

    public List<Vehicle> Vehicles => vehicles;
    public List<Customer> Customers => customers;
    public List<Rental> Rentals => rentals;

    // Add vehicle
    public void AddVehicle(Vehicle vehicle)
    {
        vehicles.Add(vehicle);
        Console.WriteLine("Vehicle added successfully.");
    }

    // Register customer
    public Customer RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        Customer customer = new Customer(
            customerName, email, phoneNumber, age, city);

        customers.Add(customer);

        return customer;
    }

    public Customer? FindCustomer(string phoneNumber)
    {
        return customers.FirstOrDefault(
            c => c.PhoneNumber == phoneNumber);
    }

    // Method overloading: SearchVehicle
    public Vehicle? SearchVehicle(int vehicleId)
    {
        return vehicles.FirstOrDefault(
            v => v.VehicleId == vehicleId);
    }

    public Vehicle? SearchVehicle(string vehicleName)
    {
        return vehicles.FirstOrDefault(
            v => v.VehicleName.Equals(
                vehicleName,
                StringComparison.OrdinalIgnoreCase));
    }

    public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
    {
        return vehicles.Where(
            v => v.RentalPricePerDay <= maximumRentalPrice).ToList();
    }

    // Method overloading: DisplayBooking
    public void DisplayBooking(int bookingId, string customerName)
    {
        Rental? rental = rentals.FirstOrDefault(
            r => r.BookingId == bookingId &&
                 r.Customer.CustomerName == customerName);

        if (rental == null)
        {
            Console.WriteLine("Booking not found.");
            return;
        }

        rental.DisplayInvoice();
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        DisplayBooking(bookingId, customerName);
    }

    // Static method overloading: CalculateBill
    public static decimal CalculateBill(decimal price)
    {
        return price;
    }

    public static decimal CalculateBill(decimal price, int days)
    {
        return price * days;
    }

    public static decimal CalculateBill(
        decimal price, int days, decimal discount)
    {
        decimal amount = price * days;
        return amount - (amount * discount / 100m);
    }

    // params parameter
    public static decimal CalculateTotalAdditionalCharges(
        params decimal[] charges)
    {
        return charges.Sum();
    }

    // Optional parameters
    public Rental? BookVehicle(
        int vehicleId,
        string customerName,
        int rentalDays = 1,
        bool insuranceRequired = false,
        decimal discountPercentage = 0)
    {
        Vehicle? vehicle = SearchVehicle(vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return null;
        }

        Customer? customer = customers.FirstOrDefault(
            c => c.CustomerName.Equals(
                customerName,
                StringComparison.OrdinalIgnoreCase));

        if (customer == null)
        {
            Console.WriteLine("Customer not found. Register first.");
            return null;
        }

        if (!Vehicle.ValidateRentalDays(rentalDays))
        {
            Console.WriteLine("Rental duration must be between 1 and 30 days.");
            return null;
        }

        if (discountPercentage < 0 || discountPercentage > 100)
        {
            Console.WriteLine("Discount must be between 0 and 100.");
            return null;
        }

        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is not available.");
            return null;
        }

        decimal insuranceCharge = insuranceRequired ? 500m : 0m;

        if (!vehicle.RentVehicle())
        {
            return null;
        }

        Rental rental = new Rental(
            nextBookingId++,
            vehicle,
            customer,
            rentalDays,
            insuranceCharge,
            discountPercentage);

        rentals.Add(rental);

        Vehicle.totalBookings++;
        Vehicle.totalRevenue += rental.TotalRentalAmount;

        rental.DisplayInvoice();

        Console.WriteLine("Vehicle booked successfully!");

        return rental;
    }

    // Return vehicle
    public bool ReturnVehicle(int vehicleId)
    {
        Vehicle? vehicle = SearchVehicle(vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return false;
        }

        if (vehicle.IsAvailable)
        {
            Console.WriteLine("This vehicle is already available.");
            return false;
        }

        vehicle.ReturnVehicle();

        Console.WriteLine("Vehicle returned successfully.");
        return true;
    }

    public void DisplayAllVehicles()
    {
        if (vehicles.Count == 0)
        {
            Console.WriteLine("No vehicles registered.");
            return;
        }

        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.DisplayVehicleDetails();
        }
    }

    public void DisplayAvailableVehicles()
    {
        bool found = false;

        foreach (Vehicle vehicle in vehicles)
        {
            if (!vehicle.IsAvailable)
                continue;

            vehicle.DisplayVehicleDetails();
            found = true;
        }

        if (!found)
        {
            Console.WriteLine("No vehicles are currently available.");
        }
    }

    public void DisplayBookingHistory()
    {
        if (rentals.Count == 0)
        {
            Console.WriteLine("No booking history available.");
            return;
        }

        foreach (Rental rental in rentals)
        {
            rental.DisplayInvoice();
        }
    }

    public void DisplayCustomers()
    {
        if (customers.Count == 0)
        {
            Console.WriteLine("No customers registered.");
            return;
        }

        foreach (Customer customer in customers)
        {
            customer.DisplayCustomerDetails();
        }
    }

    // Demonstrates named arguments in different orders
    public void DemonstrateNamedArguments()
    {
        Customer first = RegisterCustomer(
            customerName: "Ravi Kumar",
            email: "ravi@gmail.com",
            phoneNumber: "9876543210",
            age: 25,
            city: "Hyderabad");

        Customer second = RegisterCustomer(
            city: "Vijayawada",
            age: 23,
            phoneNumber: "9876543211",
            email: "satya@gmail.com",
            customerName: "Satya");

        first.CustomerPin = "1234";
        second.CustomerPin = "5678";
    }
}
