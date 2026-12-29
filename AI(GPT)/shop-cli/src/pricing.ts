import type { Inventory } from "./inventory.js";
import type { CustomerType, OrderLine, OrderResult, PricedLine } from "./models.js";

export const BULK_THRESHOLD = 10; // units of ONE product
export const BULK_DISCOUNT = 0.1; // 10%
export const MEMBER_DISCOUNT = 0.05; // 5%, applied after the bulk discount

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * Pricing rules:
 *  - Buying 10 or more units of the same product gives 10% off that line.
 *  - Members get a further 5% off the (already discounted) line.
 */
export function calculateOrder(
  lines: OrderLine[],
  inventory: Inventory,
  customer: CustomerType = "regular",
): OrderResult {
  const priced: PricedLine[] = [];

  for (const line of lines) {
    const product = inventory.getProduct(line.productId);
    if (!product) throw new Error(`Unknown product: ${line.productId}`);
    if (line.quantity <= 0) throw new Error("Quantity must be positive");
    if (line.quantity > product.stock) {
      throw new Error(
        `Insufficient stock for ${product.name}: requested ${line.quantity}, available ${product.stock}`,
      );
    }

    const gross = product.price * line.quantity;
    const bulkDiscount = line.quantity >= BULK_THRESHOLD ? gross * BULK_DISCOUNT : 0;
    const afterBulk = gross - bulkDiscount;
    const memberDiscount = customer === "member" ? afterBulk * MEMBER_DISCOUNT : 0;

    priced.push({
      productId: product.id,
      name: product.name,
      quantity: line.quantity,
      gross: round2(gross),
      bulkDiscount: round2(bulkDiscount),
      memberDiscount: round2(memberDiscount),
      net: round2(afterBulk - memberDiscount),
    });
  }

  const subtotal = round2(priced.reduce((s, l) => s + l.gross, 0));
  const total = round2(priced.reduce((s, l) => s + l.net, 0));
  return { lines: priced, subtotal, discount: round2(subtotal - total), total };
}
