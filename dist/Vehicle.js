"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehicle = void 0;
class Vehicle {
    constructor(id, brand, model, pricePerHour, available = true) {
        this.id = id;
        this.brand = brand;
        this.model = model;
        this.pricePerHour = pricePerHour;
        this.available = available;
    }
    isAvailable() {
        return this.available;
    }
    rentOut() {
        this.available = false;
    }
    returnBack() {
        this.available = true;
    }
    toString() {
        return `${this.brand} ${this.model} (ID: ${this.id})`;
    }
}
exports.Vehicle = Vehicle;
