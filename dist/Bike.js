"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bike = void 0;
const Vehicle_1 = require("./Vehicle");
class Bike extends Vehicle_1.Vehicle {
    constructor(id, brand, model, pricePerHour) {
        super(id, brand, model, pricePerHour);
    }
    calculateRent(hours) {
        const base = this.pricePerHour * hours;
        if (hours >= 8) {
            return base * 0.9;
        }
        return base;
    }
}
exports.Bike = Bike;
