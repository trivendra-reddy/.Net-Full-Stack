"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    catalog;
    constructor(userId, name, email, catalog) {
        super(userId, name, email);
        this.catalog = catalog;
    }
    displayRole() {
        console.log(`Role: Customer | Name: ${this.name} | Contact: ${this.email}`);
    }
    viewProducts() {
        console.log(`\n--- Catalog viewed by ${this.name} ---`);
        if (this.catalog.length === 0) {
            console.log("No products available.");
            return;
        }
        this.catalog.forEach((product, idx) => {
            console.log(`${idx + 1}. ${product.getSummary()}`);
        });
    }
    // Single implementation handling all overloads
    placeOrder(productName, quantity = 1, couponCode) {
        if (quantity <= 0) {
            throw new Error("Order quantity must be at least 1.");
        }
        const product = this.catalog.find((item) => item.getProductName().toLowerCase() === productName.toLowerCase());
        if (!product) {
            throw new Error(`Product "${productName}" is not available in the catalog.`);
        }
        const unitPrice = product.getPrice();
        const subtotal = unitPrice * quantity;
        const discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(subtotal, couponCode);
        const totalAmount = ShoppingUtils_1.ShoppingUtils.calculateTotal(unitPrice, quantity, couponCode);
        const orderId = ShoppingUtils_1.ShoppingUtils.generateOrderId();
        const order = {
            orderId,
            customerId: this.userId,
            customerName: this.name,
            productName: product.getProductName(),
            quantity,
            unitPrice,
            discount,
            totalAmount,
            couponCode,
        };
        console.log(`\nOrder Placed [${order.orderId}] by ${this.name} (${this.email}): ` +
            `${order.quantity} x ${order.productName} @ $${order.unitPrice.toFixed(2)}` +
            (order.couponCode ? ` | Coupon: ${order.couponCode} (-$${order.discount.toFixed(2)})` : "") +
            ` | Total: $${order.totalAmount.toFixed(2)}`);
        return order;
    }
}
exports.Customer = Customer;
