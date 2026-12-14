"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, couponCode) {
        if (!couponCode) {
            return 0;
        }
        const normalizedCode = couponCode.trim().toUpperCase();
        switch (normalizedCode) {
            case "SAVE10":
                return Number((amount * 0.1).toFixed(2));
            case "SAVE20":
                return Number((amount * 0.2).toFixed(2));
            case "WELCOME50":
                return Math.min(amount, 50);
            default:
                return 0;
        }
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(unitPrice, quantity, couponCode) {
        const subtotal = unitPrice * quantity;
        const discount = calculateDiscount(subtotal, couponCode);
        const total = subtotal - discount;
        return Number(Math.max(0, total).toFixed(2));
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        const timestamp = Date.now().toString(36).toUpperCase();
        const randomPart = Math.floor(1000 + Math.random() * 9000);
        return `ORD-${timestamp}-${randomPart}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
