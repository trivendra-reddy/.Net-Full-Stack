
namespace VehicleRentalSystem;

public class Rental
{
    public int BookingId { get; set; }
    public Vehicle Vehicle { get; set; }
    public Customer Customer { get; set; }
    public int RentalDays { get; set; }

    public decimal BaseRentalAmount { get; set; }
    public decimal AdditionalCharge { get; set; }
    public decimal InsuranceCharge { get; set; }
    public decimal DiscountPercentage { get; set; }

    public decimal Subtotal =>
        BaseRentalAmount + AdditionalCharge + InsuranceCharge;

    public decimal DiscountAmount =>
        Subtotal * DiscountPercentage / 100m;

    public decimal TaxableAmount =>
        Subtotal - DiscountAmount;

    public decimal GSTAmount =>
        TaxableAmount * Vehicle.GST_RATE / 100m;

    public decimal TotalRentalAmount =>
        TaxableAmount + GSTAmount;

    public DateTime BookingDate { get; set; }

    public Rental(
        int bookingId,
        Vehicle vehicle,
        Customer customer,
        int rentalDays,
        decimal insuranceCharge,
        decimal discountPercentage)
    {
        BookingId = bookingId;
        Vehicle = vehicle;
        Customer = customer;
        RentalDays = rentalDays;

        BaseRentalAmount = vehicle.RentalPricePerDay * rentalDays;

        AdditionalCharge =
            vehicle.CalculateRental(rentalDays) - BaseRentalAmount;

        InsuranceCharge = insuranceCharge;
        DiscountPercentage = discountPercentage;

        BookingDate = DateTime.Now;
    }

    public void DisplayInvoice()
    {
        Console.WriteLine("\n======================================");
        Console.WriteLine("             RENTAL INVOICE");
        Console.WriteLine("======================================");

        Console.WriteLine("Booking ID: " + BookingId);
        Console.WriteLine("Customer Name: " + Customer.CustomerName);
        Console.WriteLine("Vehicle Name: " + Vehicle.VehicleName);
        Console.WriteLine("Rental Days: " + RentalDays);

        Console.WriteLine("--------------------------------------");
        Console.WriteLine("Base Rental Amount: Rs. " + BaseRentalAmount);
        Console.WriteLine("Vehicle Extra Charge: Rs. " + AdditionalCharge);
        Console.WriteLine("Additional Insurance: Rs. " + InsuranceCharge);
        Console.WriteLine("Subtotal: Rs. " + Subtotal);
        Console.WriteLine("Discount (" + DiscountPercentage +
                          "%): Rs. " + DiscountAmount);
        Console.WriteLine("Taxable Amount: Rs. " + TaxableAmount);
        Console.WriteLine("GST (18%): Rs. " + GSTAmount);

        Console.WriteLine("--------------------------------------");
        Console.WriteLine("FINAL RENTAL AMOUNT: Rs. " +
                          TotalRentalAmount);
        Console.WriteLine("======================================");
    }
}
