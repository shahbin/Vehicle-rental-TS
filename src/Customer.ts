export class Customer {
  private rentedVehicles: string[] = [];

  constructor(
    public name: string,
    public phone: string
  ) {}

  addVehicle(id: string): void {
    this.rentedVehicles.push(id);
  }

  listVehicles(): string[] {
    return [...this.rentedVehicles];
  }

  toString(): string {
    return `${this.name} (${this.phone})`;
  }
}
