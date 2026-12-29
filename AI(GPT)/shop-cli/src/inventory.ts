import type { Product } from "./models.js";

export class Inventory {
  private products = new Map<string, Product>();

  constructor(products: Product[]) {
    for (const p of products) {
      this.products.set(p.id, { ...p });
    }
  }

  getProduct(id: string): Product | undefined {
    return this.products.get(id);
  }

  list(): Product[] {
    return [...this.products.values()];
  }

  /** Products whose stock has fallen to or below their reorder level. */
  getLowStock(): Product[] {
    return this.list().filter((p) => p.stock <= p.reorderLevel);
  }

  addStock(id: string, quantity: number): void {
    const p = this.products.get(id);
    if (!p) throw new Error(`Unknown product: ${id}`);
    if (quantity <= 0) throw new Error("Quantity must be positive");
    p.stock += quantity;
  }

  removeStock(id: string, quantity: number): void {
    const p = this.products.get(id);
    if (!p) throw new Error(`Unknown product: ${id}`);
    if (quantity <= 0) throw new Error("Quantity must be positive");
    if (quantity > p.stock) {
      throw new Error(`Insufficient stock for ${p.name}: requested ${quantity}, available ${p.stock}`);
    }
    p.stock -= quantity;
  }
}
