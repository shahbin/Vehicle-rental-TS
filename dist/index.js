"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const Car_1 = require("./Car");
const Bike_1 = require("./Bike");
const Customer_1 = require("./Customer");
const RentalService_1 = require("./RentalService");
const rentalService = new RentalService_1.RentalService();
rentalService.addVehicle(new Car_1.Car("C1", "Toyota", "Innova", 400, 7));
rentalService.addVehicle(new Car_1.Car("C2", "Hyundai", "i20", 300, 4));
rentalService.addVehicle(new Car_1.Car("C3", "Maruti Suzuki", "Swift", 280, 5));
rentalService.addVehicle(new Bike_1.Bike("B1", "Yamaha", "R15", 150));
rentalService.addVehicle(new Bike_1.Bike("B2", "Honda", "CBR", 130));
rentalService.addVehicle(new Bike_1.Bike("B3", "Royal Enfield", "Classic 350", 160));
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function showMenu() {
    console.log("\n===== VEHICLE RENTAL SYSTEM =====");
    console.log("1. Show Available Vehicles");
    console.log("2. Rent a Vehicle");
    console.log("3. Return a Vehicle");
    console.log("4. Exit");
    rl.question("Choose an option: ", handleMenu);
}
function handleMenu(choice) {
    switch (choice) {
        case "1":
            console.log("\n--- Available Vehicles ---");
            rentalService.listAvailable().forEach((v) => {
                console.log(`${v.id}: ${v.brand} ${v.model} | ₹${v.pricePerHour}/hour`);
            });
            showMenu();
            break;
        case "2":
            rentVehicleFlow();
            break;
        case "3":
            returnVehicleFlow();
            break;
        case "4":
            console.log("Exiting the system...");
            rl.close();
            break;
        default:
            console.log("Invalid choice. Try again.");
            showMenu();
    }
}
function rentVehicleFlow() {
    rl.question("Enter your name: ", (name) => {
        rl.question("Enter your phone number: ", (phone) => {
            rl.question("Enter Vehicle ID to rent: ", (vehicleId) => {
                rl.question("Enter number of hours: ", (hoursStr) => {
                    const hours = Number(hoursStr);
                    const customer = new Customer_1.Customer(name, phone);
                    const vehicle = rentalService.findVehicle(vehicleId);
                    if (!vehicle) {
                        console.log("Vehicle not found.");
                        return showMenu();
                    }
                    // Calculate rent but DO NOT book yet
                    const totalAmount = vehicle.calculateRent(hours);
                    // Determine extra charges & discount
                    let extra = "NO";
                    let discount = "NO";
                    if (vehicle instanceof Car_1.Car) {
                        extra = vehicle.seats > 4 ? "YES" : "NO";
                        discount = "NO";
                    }
                    else if (vehicle instanceof Bike_1.Bike) {
                        extra = "NO";
                        discount = hours >= 8 ? "YES" : "NO";
                    }
                    console.log(`\nVehicle: ${vehicle.brand} ${vehicle.model}`);
                    console.log(`Base Price: ₹${vehicle.pricePerHour}/hour`);
                    console.log(`Extra Charges Applied: ${extra}`);
                    console.log(`Discount Applied: ${discount}`);
                    console.log(`Total Rent: ₹${totalAmount}\n`);
                    // Confirmation step
                    rl.question("Do you want to continue? (yes/no): ", (answer) => {
                        if (answer.toLowerCase() !== "yes") {
                            console.log("Booking cancelled.\n");
                            return showMenu();
                        }
                        // Confirm booking
                        const result = rentalService.rentVehicle(customer, vehicleId, hours);
                        console.log(result.message);
                        console.log(`Amount to pay: ₹${result.amount}\n`);
                        showMenu();
                    });
                });
            });
        });
    });
}
function returnVehicleFlow() {
    rl.question("Enter Vehicle ID to return: ", (vehicleId) => {
        const result = rentalService.returnVehicle(vehicleId);
        console.log("\n" + result.message);
        showMenu();
    });
}
showMenu();
