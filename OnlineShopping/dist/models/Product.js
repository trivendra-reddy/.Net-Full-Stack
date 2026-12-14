"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    productId;
    productName;
    price;
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    setProductId(productId) {
        if (!productId.trim()) {
            throw new Error("Product ID cannot be empty.");
        }
        this.productId = productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(productName) {
        if (!productName.trim()) {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = productName;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Product price cannot be negative.");
        }
        this.price = price;
    }
    getSummary() {
        return `[${this.productId}] ${this.productName} - $${this.price.toFixed(2)}`;
    }
}
exports.Product = Product;
