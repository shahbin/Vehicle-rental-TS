import { Vehicle } from "./Vehicle";
export class Car extends Vehicle {
  constructor(
    id: string,
    brand: string,
    model: string,
    pricePerHour: number,
    public seats: number
  ) {
    super(id, brand, model, pricePerHour);
  }

  calculateRent(hours: number): number {
    const base = this.pricePerHour * hours;
    const seatCharge = Math.max(0, this.seats - 4) * 20;
    const fixedFee = 150;

    return base + seatCharge + fixedFee;
  }
}
