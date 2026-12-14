"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    // Accessible everywhere
    userId;
    name;
    // Accessible within User and subclasses (Customer, Admin)
    email;
    // Accessible only within User
    lastLoginAt = null;
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    login() {
        this.lastLoginAt = new Date();
        console.log(`${this.name} (${this.email}) logged in at ${this.lastLoginAt.toISOString()}.`);
    }
    getLastLoginStatus() {
        return this.lastLoginAt
            ? `Last login recorded at ${this.lastLoginAt.toISOString()}`
            : "User has not logged in yet.";
    }
}
exports.User = User;
