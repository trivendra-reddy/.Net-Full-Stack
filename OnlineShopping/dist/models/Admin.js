"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    products;
    constructor(userId, name, email, products) {
        super(userId, name, email);
        this.products = products;
    }
    displayRole() {
        console.log(`Role: Administrator | Name: ${this.name} | Admin Email: ${this.email}`);
    }
    addProduct(product) {
        this.products.push(product);
        console.log(`Admin ${this.name} added product: ${product.getSummary()}`);
    }
    updateProduct(productId, updatedName, updatedPrice) {
        const target = this.products.find((item) => item.getProductId() === productId);
        if (!target) {
            console.log(`Product with ID "${productId}" not found for update.`);
            return false;
        }
        target.setProductName(updatedName);
        target.setPrice(updatedPrice);
        console.log(`Admin ${this.name} updated product: ${target.getSummary()}`);
        return true;
    }
    deleteProduct(productId) {
        const index = this.products.findIndex((item) => item.getProductId() === productId);
        if (index === -1) {
            console.log(`Product with ID "${productId}" not found for deletion.`);
            return false;
        }
        const [removed] = this.products.splice(index, 1);
        console.log(`Admin ${this.name} deleted product: ${removed.getSummary()}`);
        return true;
    }
}
exports.Admin = Admin;
