
namespace VehicleRentalSystem;

public static class TypeCastingDemo
{
    public static void Demonstrate()
    {
        Console.WriteLine("\n========== TYPE CASTING ==========");

        // 1. Implicit casting
        byte smallNumber = 100;
        int intNumber = smallNumber;

        int normalNumber = 500;
        long longNumber = normalNumber;

        int value = 250;
        double doubleValue = value;

        char letter = 'A';
        int characterValue = letter;

        Console.WriteLine("\n--- Implicit Casting ---");
        Console.WriteLine($"byte to int: {smallNumber} -> {intNumber}");
        Console.WriteLine($"int to long: {normalNumber} -> {longNumber}");
        Console.WriteLine($"int to double: {value} -> {doubleValue}");
        Console.WriteLine($"char to int: {letter} -> {characterValue}");

        // 2. Explicit casting
        double decimalValue = 125.75;
        int convertedInt = (int)decimalValue;

        decimal money = 999.99m;
        int convertedMoney = (int)money;

        long largeNumber = 100000;
        int smallerNumber = (int)largeNumber;

        int asciiValue = 66;
        char convertedChar = (char)asciiValue;

        Console.WriteLine("\n--- Explicit Casting ---");
        Console.WriteLine($"double to int: {decimalValue} -> {convertedInt}");
        Console.WriteLine($"decimal to int: {money} -> {convertedMoney}");
        Console.WriteLine($"long to int: {largeNumber} -> {smallerNumber}");
        Console.WriteLine($"int to char: {asciiValue} -> {convertedChar}");

        // 3. Upcasting
        Console.WriteLine("\n--- Upcasting and Runtime Polymorphism ---");

        Vehicle car = new Car(
            201, "Hyundai Creta", 1500m, 5, "Petrol", true);

        Vehicle bike = new Bike(
            202, "Royal Enfield", 500m, 350, true, 35m);

        Vehicle truck = new Truck(
            203, "Tata Truck", 3000m, 10m, 10, 15m);

        car.DisplayVehicleDetails();
        bike.DisplayVehicleDetails();
        truck.DisplayVehicleDetails();

        Console.WriteLine("\nCar rental for 2 days: Rs. " +
                          car.CalculateRental(2));

        Console.WriteLine("Bike rental for 2 days: Rs. " +
                          bike.CalculateRental(2));

        Console.WriteLine("Truck rental for 2 days: Rs. " +
                          truck.CalculateRental(2));

        // 4. Safe downcasting
        Console.WriteLine("\n--- Safe Downcasting ---");

        if (car is Car actualCar)
        {
            Console.WriteLine("Car seats: " + actualCar.NumberOfSeats);
        }

        if (bike is Bike actualBike)
        {
            Console.WriteLine(
                "Bike engine capacity: " + actualBike.EngineCapacity);
        }

        if (truck is Truck actualTruck)
        {
            Console.WriteLine(
                "Truck wheels: " + actualTruck.NumberOfWheels);
        }

        // Safe pattern: don't force an invalid cast.
        if (car is Truck)
        {
            Console.WriteLine("This is a truck.");
        }
        else
        {
            Console.WriteLine("Car object cannot be downcast to Truck.");
        }
    }
}
