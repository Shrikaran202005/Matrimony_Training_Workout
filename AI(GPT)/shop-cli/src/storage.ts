import { readFileSync, writeFileSync } from "node:fs";
import type { Product, Sale } from "./models.js";

export function loadProducts(path = "data/products.json"): Product[] {
  return JSON.parse(readFileSync(path, "utf-8")) as Product[];
}

export function saveProducts(products: Product[], path = "data/products.json"): void {
  writeFileSync(path, JSON.stringify(products, null, 2));
}

export function loadSales(path = "data/sales.json"): Sale[] {
  return JSON.parse(readFileSync(path, "utf-8")) as Sale[];
}
