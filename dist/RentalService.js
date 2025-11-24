"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalService = void 0;
class RentalService {
    constructor() {
        this.vehicles = [];
    }
    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }
    findVehicle(id) {
        return this.vehicles.find(v => v.id === id);
    }
    listAvailable() {
        return this.vehicles.filter(v => v.isAvailable());
    }
    rentVehicle(customer, id, hours) {
        const vehicle = this.findVehicle(id);
        if (!vehicle) {
            return { success: false, message: "Vehicle not found" };
        }
        if (!vehicle.isAvailable()) {
            return { success: false, message: "Vehicle is not available" };
        }
        vehicle.rentOut();
        customer.addVehicle(vehicle.id);
        const amount = vehicle.calculateRent(hours);
        const time = hours === 1 ? 'hour' : 'hours';
        return {
            success: true,
            amount,
            message: `${customer.toString()} rented ${vehicle.toString()} for ${hours} ${time}`
        };
    }
    returnVehicle(vehicleId) {
        const vehicle = this.findVehicle(vehicleId);
        if (!vehicle) {
            return { success: false, message: "Vehicle not found" };
        }
        if (vehicle.isAvailable()) {
            return { success: false, message: 'Vehicle is already available.' };
        }
        vehicle.returnBack();
        return {
            success: true,
            message: `${vehicle.toString()} returned successfully.`
        };
    }
    printInventory() {
        console.log("----- Inventory -----");
        for (const v of this.vehicles) {
            console.log(`${v.toString()} | Available: ${v.isAvailable()} | ₹${v.pricePerHour}/hour`);
        }
    }
}
exports.RentalService = RentalService;
