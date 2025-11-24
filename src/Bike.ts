import { Vehicle } from "./Vehicle";
export class Bike extends Vehicle {
  constructor(
    id: string,
    brand: string,
    model: string,
    pricePerHour: number
  ) {
    super(id, brand, model, pricePerHour);
  }

  calculateRent(hours: number): number {
    const base = this.pricePerHour * hours;

    if (hours >= 8) {
      return base * 0.9; 
    }
    return base;
  }
}
