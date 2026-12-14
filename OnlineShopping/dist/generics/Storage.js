"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        if (index < 0 || index >= this.items.length) {
            throw new RangeError(`Index ${index} is out of bounds.`);
        }
        return this.items[index];
    }
    getAllItems() {
        return [...this.items];
    }
}
exports.Storage = Storage;
