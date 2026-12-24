
namespace VehicleRentalSystem;

class Program
{
    static void Main(string[] args)
    {
        Console.Title = "Vehicle Rental Management System";

        RentalService service = new RentalService();

        // =========================================
        // 1. ADD DEFAULT VEHICLES
        // =========================================

        Car car1 = new Car(
            Vehicle.GenerateVehicleId(),
            "Toyota Innova",
            1500m,
            7,
            "Diesel",
            true
        )
        {
            RegistrationNumber = "CAR-001",
            VehicleColor = "White"
        };

        Car car2 = new Car(
            Vehicle.GenerateVehicleId(),
            "Honda City",
            1200m,
            5,
            "Petrol",
            true
        )
        {
            RegistrationNumber = "CAR-002",
            VehicleColor = "Black"
        };

        Bike bike1 = new Bike(
            Vehicle.GenerateVehicleId(),
            "Royal Enfield",
            800m,
            350,
            true,
            35
        )
        {
            RegistrationNumber = "BIKE-001",
            VehicleColor = "Black"
        };

        Bike bike2 = new Bike(
            Vehicle.GenerateVehicleId(),
            "Honda Activa",
            500m,
            110,
            true,
            45
        )
        {
            RegistrationNumber = "BIKE-002",
            VehicleColor = "Blue"
        };

        Truck truck1 = new Truck(
            Vehicle.GenerateVehicleId(),
            "Tata Truck",
            3000m,
            10,
            6,
            5000
        )
        {
            RegistrationNumber = "TRUCK-001",
            VehicleColor = "White"
        };

        Truck truck2 = new Truck(
            Vehicle.GenerateVehicleId(),
            "Ashok Leyland",
            3500m,
            12,
            8,
            8000
        )
        {
            RegistrationNumber = "TRUCK-002",
            VehicleColor = "Red"
        };

        service.AddVehicle(car1);
        service.AddVehicle(car2);
        service.AddVehicle(bike1);
        service.AddVehicle(bike2);
        service.AddVehicle(truck1);
        service.AddVehicle(truck2);

        // =========================================
        // 2. CONFIGURATION
        // =========================================

        RentalConfiguration configuration = RentalConfiguration.Create();

        configuration.DisplayConfiguration();

        // =========================================
        // 3. TYPE CASTING DEMONSTRATION
        // =========================================

        TypeCastingDemo.Demonstrate();

        // =========================================
        // 4. STATIC METHOD DEMONSTRATION
        // =========================================

        Console.WriteLine("\n========== STATIC METHOD DEMONSTRATION ==========");

        Console.WriteLine("Bill 1: Rs. " + RentalService.CalculateBill(1500m));

        Console.WriteLine("Bill 2: Rs. " + RentalService.CalculateBill(1500m, 2));

        Console.WriteLine("Bill 3: Rs. " + RentalService.CalculateBill(1500m, 2, 500m));

        // =========================================
        // 5. IN, OUT AND PARAMS DEMONSTRATION
        // =========================================

        Console.WriteLine("\n========== IN, OUT AND PARAMS DEMONSTRATION ==========");

        decimal samplePrice = 1500m;

        Vehicle.DisplayRentalPrice(in samplePrice);

        decimal sampleBaseAmount;
        decimal sampleGST;
        decimal sampleTotal;

        Vehicle.CalculateRentalBill(
            1500m,
            2,
            out sampleBaseAmount,
            out sampleGST,
            out sampleTotal
        );

        Console.WriteLine("Base Amount: Rs. " + sampleBaseAmount);
        Console.WriteLine("GST Amount: Rs. " + sampleGST);
        Console.WriteLine("Total Amount: Rs. " + sampleTotal);

        decimal additionalCharges =
            Vehicle.CalculateTotalAdditionalCharges(100m, 200m, 300m);

        Console.WriteLine("Additional Charges: Rs. " + additionalCharges);

        // =========================================
        // 6. MAIN MENU
        // =========================================

        bool running = true;

        while (running)
        {
            Console.WriteLine("\n==============================================");
            Console.WriteLine("       VEHICLE RENTAL MANAGEMENT SYSTEM");
            Console.WriteLine("==============================================");

            Console.WriteLine("1.  Add Vehicle");
            Console.WriteLine("2.  Display All Vehicles");
            Console.WriteLine("3.  Display Available Vehicles");
            Console.WriteLine("4.  Register Customer");
            Console.WriteLine("5.  Search Vehicle");
            Console.WriteLine("6.  Book Vehicle");
            Console.WriteLine("7.  Return Vehicle");
            Console.WriteLine("8.  Calculate Rental Bill");
            Console.WriteLine("9.  Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");

            Console.WriteLine("==============================================");

            int choice = InputHelper.ReadInt("Enter your choice: ");

            switch (choice)
            {
                // =================================
                // OPTION 1: ADD VEHICLE
                // =================================

                case 1:
                {
                    Console.WriteLine("\n========== ADD VEHICLE ==========");

                    Console.WriteLine("1. Car");
                    Console.WriteLine("2. Bike");
                    Console.WriteLine("3. Truck");

                    int vehicleType = InputHelper.ReadInt("Select vehicle type: ");

                    string name = InputHelper.ReadText("Enter vehicle name: ");
                    decimal price = InputHelper.ReadDecimal("Enter rental price per day: ");
                    string registration = InputHelper.ReadText("Enter registration number: ");
                    string color = InputHelper.ReadText("Enter vehicle color: ");

                    int vehicleId = Vehicle.GenerateVehicleId();

                    Vehicle? newVehicle = null;

                    switch (vehicleType)
                    {
                        case 1:
                        {
                            int seats = InputHelper.ReadInt("Enter number of seats: ");

                            string fuelType = InputHelper.ReadText("Enter fuel type: ");

                            bool ac = InputHelper.ReadYesNo("Is AC available? (yes/no): ");

                            newVehicle = new Car(
                                vehicleId,
                                name,
                                price,
                                seats,
                                fuelType,
                                ac
                            )
                            {
                                RegistrationNumber = registration,
                                VehicleColor = color
                            };

                            break;
                        }

                        case 2:
                        {
                            int engineCapacity =
                                InputHelper.ReadInt("Enter engine capacity: ");

                            bool helmet =
                                InputHelper.ReadYesNo("Is helmet available? (yes/no): ");

                            decimal mileage =
                                InputHelper.ReadDecimal("Enter mileage: ");

                            newVehicle = new Bike(
                                vehicleId,
                                name,
                                price,
                                engineCapacity,
                                helmet,
                                mileage
                            )
                            {
                                RegistrationNumber = registration,
                                VehicleColor = color
                            };

                            break;
                        }

                        case 3:
                        {
                            decimal loadingCapacity =
                                InputHelper.ReadDecimal("Enter loading capacity: ");

                            int wheels =
                                InputHelper.ReadInt("Enter number of wheels: ");

                            decimal maximumLoad =
                                InputHelper.ReadDecimal("Enter maximum load: ");

                            newVehicle = new Truck(
                                vehicleId,
                                name,
                                price,
                                loadingCapacity,
                                wheels,
                                maximumLoad
                            )
                            {
                                RegistrationNumber = registration,
                                VehicleColor = color
                            };

                            break;
                        }

                        default:
                            Console.WriteLine("Invalid vehicle type.");
                            break;
                    }

                    if (newVehicle != null)
                    {
                        service.AddVehicle(newVehicle);

                        Console.WriteLine("\nVehicle added successfully!");
                        Console.WriteLine("Generated Vehicle ID: " + vehicleId);
                    }

                    break;
                }

                // =================================
                // OPTION 2: DISPLAY ALL VEHICLES
                // =================================

                case 2:
                {
                    service.DisplayAllVehicles();
                    break;
                }

                // =================================
                // OPTION 3: AVAILABLE VEHICLES
                // =================================

                case 3:
                {
                    service.DisplayAvailableVehicles();
                    break;
                }

                // =================================
                // OPTION 4: REGISTER CUSTOMER
                // =================================

                case 4:
                {
                    Console.WriteLine("\n========== CUSTOMER REGISTRATION ==========");

                    string customerName =
                        InputHelper.ReadText("Enter customer name: ");

                    string email =
                        InputHelper.ReadText("Enter email: ");

                    string phone =
                        InputHelper.ReadText("Enter phone number: ");

                    int age =
                        InputHelper.ReadInt("Enter age: ");

                    string city =
                        InputHelper.ReadText("Enter city: ");

                    string pin =
                        InputHelper.ReadText("Enter four-digit PIN: ");
Customer customer = service.RegisterCustomer(
    customerName,
    email,
    phone,
    age,
    city
);

                    // Write-only property
                    customer.CustomerPin = pin;

                    Console.WriteLine("\nCustomer registered successfully!");

                    customer.DisplayCustomerDetails();

                    break;
                }

                // =================================
                // OPTION 5: SEARCH VEHICLE
                // =================================

               
case 5:
{
    Console.WriteLine("\n========== SEARCH VEHICLE ==========");

    Console.WriteLine("1. Search by Vehicle ID");
    Console.WriteLine("2. Search by Vehicle Name");
    Console.WriteLine("3. Search by Maximum Rental Price");

    int searchChoice = InputHelper.ReadInt("Enter search option: ");

    switch (searchChoice)
    {
        case 1:
        {
            int id = InputHelper.ReadInt("Enter vehicle ID: ");

            Vehicle? foundVehicle = service.SearchVehicle(id);

            if (foundVehicle != null)
            {
                foundVehicle.DisplayVehicleDetails();
            }
            else
            {
                Console.WriteLine("Vehicle not found.");
            }

            break;
        }

        case 2:
        {
            string vehicleName =
                InputHelper.ReadText("Enter vehicle name: ");

            Vehicle? foundVehicle = service.SearchVehicle(vehicleName);

            if (foundVehicle != null)
            {
                foundVehicle.DisplayVehicleDetails();
            }
            else
            {
                Console.WriteLine("Vehicle not found.");
            }

            break;
        }

        case 3:
        {
            decimal maxPrice =
                InputHelper.ReadDecimal("Enter maximum price: ");

            List<Vehicle> foundVehicles =
                service.SearchVehicle(maxPrice);

            if (foundVehicles.Count > 0)
            {
                Console.WriteLine("\nVehicles within your budget:");

                foreach (Vehicle vehicle in foundVehicles)
                {
                    vehicle.DisplayVehicleDetails();
                }
            }
            else
            {
                Console.WriteLine("No vehicles found within this price.");
            }

            break;
        }

        default:
            Console.WriteLine("Invalid search option.");
            break;
    }

    break;
}

                // =================================
                // OPTION 6: BOOK VEHICLE
                // =================================

                case 6:
                {
                    Console.WriteLine("\n========== BOOK VEHICLE ==========");

                    int id = InputHelper.ReadInt("Enter vehicle ID: ");

                    string customerName =
                        InputHelper.ReadText("Enter registered customer name: ");

                    int days =
                        InputHelper.ReadInt("Enter number of rental days: ");

                    bool insurance =
                        InputHelper.ReadYesNo("Do you need additional insurance? (yes/no): ");

                    decimal discount =
                        InputHelper.ReadDecimal("Enter discount percentage (0 if none): ");

                    // Named arguments and optional parameters
                    Rental? booking = service.BookVehicle(
                        vehicleId: id,
                        customerName: customerName,
                        rentalDays: days,
                        insuranceRequired: insurance,
                        discountPercentage: discount
                    );

                    if (booking != null)
                    {
                        // Demonstrating overloaded methods
                        service.DisplayBooking(
                            booking.BookingId,
                            booking.Customer.CustomerName
                        );

                        service.DisplayBooking(
                            booking.Customer.CustomerName,
                            booking.BookingId
                        );
                    }

                    break;
                }

                // =================================
                // OPTION 7: RETURN VEHICLE
                // =================================

                case 7:
                {
                    Console.WriteLine("\n========== RETURN VEHICLE ==========");

                    int vehicleId =
                        InputHelper.ReadInt("Enter vehicle ID to return: ");

                    service.ReturnVehicle(vehicleId);

                    break;
                }

                // =================================
                // OPTION 8: CALCULATE RENTAL BILL
                // =================================

                case 8:
                {
                    Console.WriteLine("\n========== CALCULATE RENTAL BILL ==========");

                    decimal price =
                        InputHelper.ReadDecimal("Enter rental price per day: ");

                    int days =
                        InputHelper.ReadInt("Enter number of rental days: ");

                    decimal baseAmount;
                    decimal gstAmount;
                    decimal totalAmount;

                    Vehicle.CalculateRentalBill(
                        price,
                        days,
                        out baseAmount,
                        out gstAmount,
                        out totalAmount
                    );

                    Console.WriteLine("\n========== RENTAL BILL ==========");

                    Console.WriteLine("Price Per Day: Rs. " + price);
                    Console.WriteLine("Rental Days: " + days);
                    Console.WriteLine("Base Amount: Rs. " + baseAmount);
                    Console.WriteLine("GST (18%): Rs. " + gstAmount);
                    Console.WriteLine("Total Amount: Rs. " + totalAmount);

                    break;
                }

                // =================================
                // OPTION 9: BOOKING HISTORY
                // =================================

                case 9:
                {
                    service.DisplayBookingHistory();
                    break;
                }

                // =================================
                // OPTION 10: COMPANY STATISTICS
                // =================================

                case 10:
                {
                    Console.WriteLine("\n========== COMPANY STATISTICS ==========");

                    Vehicle.DisplayCompanyDetails();

                    Vehicle.DisplayStatistics();

                    break;
                }

                // =================================
                // OPTION 11: EXIT
                // =================================

                case 11:
                {
                    Console.WriteLine("\nThank you for using Vehicle Rental Management System!");

                    running = false;

                    break;
                }

                default:
                {
                    Console.WriteLine("Invalid choice. Please select 1 to 11.");

                    break;
                }
            }

            if (running)
            {
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
                Console.Clear();
            }
        }
    }
}
