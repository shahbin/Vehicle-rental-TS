"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
class Customer {
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
        this.rentedVehicles = [];
    }
    addVehicle(id) {
        this.rentedVehicles.push(id);
    }
    listVehicles() {
        return [...this.rentedVehicles];
    }
    toString() {
        return `${this.name} (${this.phone})`;
    }
}
exports.Customer = Customer;
