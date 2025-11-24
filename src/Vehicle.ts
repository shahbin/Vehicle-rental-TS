export abstract class Vehicle {
  constructor(
    public id: string,
    public brand: string,
    public model: string,
    public pricePerHour: number,
    protected available: boolean = true
  ) {}

  isAvailable(): boolean {
    return this.available;
  }

  rentOut(): void {
    this.available = false;
  }

  returnBack(): void {
    this.available = true;
  }

  abstract calculateRent(hours: number): number;

  toString(): string {
    return `${this.brand} ${this.model} (ID: ${this.id})`;
  }
}
