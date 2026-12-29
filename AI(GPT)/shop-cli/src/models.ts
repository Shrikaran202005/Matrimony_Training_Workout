export type CustomerType = "regular" | "member";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorderLevel: number;
}

export interface OrderLine {
  productId: string;
  quantity: number;
}

export interface PricedLine {
  productId: string;
  name: string;
  quantity: number;
  gross: number;
  bulkDiscount: number;
  memberDiscount: number;
  net: number;
}

export interface OrderResult {
  lines: PricedLine[];
  subtotal: number;
  discount: number;
  total: number;
}

export interface SaleItem {
  productId: string;
  name: string;
  category: string;
  qty: number;
  unitPrice: number;
}

export interface Sale {
  orderId: string;
  date: string;
  customer: CustomerType;
  items: SaleItem[];
  total: number;
}
