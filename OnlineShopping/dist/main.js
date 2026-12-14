"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Storage_1 = require("./generics/Storage");
// Generic storage containers for Products, Customers, and Orders
const productStorage = new Storage_1.Storage();
const customerStorage = new Storage_1.Storage();
const orderStorage = new Storage_1.Storage();
// Initialize Admin
const admin = new Admin_1.Admin("ADM-01", "Maya Lin", "maya.admin@shop.example", []);
admin.login();
admin.displayRole();
// Admin adds products
const laptop = new Product_1.Product("P-101", "Mechanical Keyboard", 120);
const mouse = new Product_1.Product("P-102", "Wireless Mouse", 45);
const monitor = new Product_1.Product("P-103", "USB-C Hub", 60);
admin.addProduct(laptop);
admin.addProduct(mouse);
admin.addProduct(monitor);
// Admin updates and deletes products
admin.updateProduct("P-102", "Ergonomic Wireless Mouse", 50);
admin.deleteProduct("P-103");
// Sync active products into generic Storage<Product>
const activeProducts = [laptop, mouse];
activeProducts.forEach((p) => productStorage.addItem(p));
// Initialize Customers and store in Storage<Customer>
const customer1 = new Customer_1.Customer("CUST-01", "Arjun Rao", "arjun.rao@mail.example", productStorage.getAllItems());
const customer2 = new Customer_1.Customer("CUST-02", "Elena Vance", "elena.vance@mail.example", productStorage.getAllItems());
customerStorage.addItem(customer1);
customerStorage.addItem(customer2);
customer1.login();
customer1.displayRole();
customer1.viewProducts();
// Demonstrate all three placeOrder() overloads
const order1 = customer1.placeOrder("Mechanical Keyboard");
const order2 = customer1.placeOrder("Ergonomic Wireless Mouse", 2);
const order3 = customer2.placeOrder("Mechanical Keyboard", 2, "SAVE10");
orderStorage.addItem(order1);
orderStorage.addItem(order2);
orderStorage.addItem(order3);
// Demonstrate negative price validation
try {
    const invalidProduct = new Product_1.Product("P-999", "Invalid Item", -15);
    productStorage.addItem(invalidProduct);
}
catch (error) {
    console.log(`\nValidation Caught: ${error.message}`);
}
// Inspect stored items via Generics
console.log(`\nStored Products Count: ${productStorage.getAllItems().length}`);
console.log(`Stored Customers Count: ${customerStorage.getAllItems().length}`);
console.log(`Stored Orders Count: ${orderStorage.getAllItems().length}`);
console.log(`First Stored Order ID: ${orderStorage.getItem(0).orderId}`);
