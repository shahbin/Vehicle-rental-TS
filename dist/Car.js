"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
const Vehicle_1 = require("./Vehicle");
class Car extends Vehicle_1.Vehicle {
    constructor(id, brand, model, pricePerHour, seats) {
        super(id, brand, model, pricePerHour);
        this.seats = seats;
    }
    calculateRent(hours) {
        const base = this.pricePerHour * hours;
        const seatCharge = Math.max(0, this.seats - 4) * 20;
        const fixedFee = 150;
        return base + seatCharge + fixedFee;
    }
}
exports.Car = Car;
