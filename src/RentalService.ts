import { Vehicle } from "./Vehicle";
import { Customer } from "./Customer";

export class RentalService {
  private vehicles: Vehicle[] = [];

  addVehicle(vehicle: Vehicle): void {
    this.vehicles.push(vehicle);
  }

  findVehicle(id: string): Vehicle | undefined {
    return this.vehicles.find(v => v.id === id);
  }

  listAvailable(): Vehicle[] {
    return this.vehicles.filter(v => v.isAvailable());
  }

  rentVehicle(customer: Customer, id: string, hours: number) {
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
    const time = hours === 1 ? 'hour' : 'hours'
    return {
      success: true,
      amount,
      message: `${customer.toString()} rented ${vehicle.toString()} for ${hours} ${time}`
    };
  }

  returnVehicle(vehicleId: string) {
    const vehicle = this.findVehicle(vehicleId);

    if (!vehicle) {
      return { success: false, message: "Vehicle not found" };
    }

    if(vehicle.isAvailable()){
      return {success:false,message:'Vehicle is already available.'}
    }

    vehicle.returnBack();
    

    return {
      success: true,
      message: `${vehicle.toString()} returned successfully.` 
    };
  }

  printInventory(): void {
    console.log("----- Inventory -----");
    for (const v of this.vehicles) {
      console.log(
        `${v.toString()} | Available: ${v.isAvailable()} | ₹${v.pricePerHour}/hour`
      );
    }
  }
}
