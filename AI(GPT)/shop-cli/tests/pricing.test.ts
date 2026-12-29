import assert from "node:assert/strict";
import test from "node:test";
import { Inventory } from "../src/inventory.js";
import { calculateOrder } from "../src/pricing.js";

const inventory = () =>
  new Inventory([
    {
      id: "P001",
      name: "Notebook A5",
      category: "stationery",
      price: 10,
      stock: 20,
      reorderLevel: 5,
    },
  ]);

test("prices quantities 9, 10, and 11 around the bulk threshold", async (t) => {
  const cases = [
    { quantity: 9, bulkDiscount: 0, net: 90 },
    { quantity: 10, bulkDiscount: 10, net: 90 },
    { quantity: 11, bulkDiscount: 11, net: 99 },
  ];

  for (const item of cases) {
    await t.test(`${item.quantity} units`, () => {
      const result = calculateOrder(
        [{ productId: "P001", quantity: item.quantity }],
        inventory(),
      );

      assert.equal(result.lines[0].gross, item.quantity * 10);
      assert.equal(result.lines[0].bulkDiscount, item.bulkDiscount);
      assert.equal(result.lines[0].net, item.net);
      assert.equal(result.total, item.net);
    });
  }
});

test("applies the member discount after the bulk discount", () => {
  const result = calculateOrder(
    [{ productId: "P001", quantity: 10 }],
    inventory(),
    "member",
  );

  assert.equal(result.lines[0].gross, 100);
  assert.equal(result.lines[0].bulkDiscount, 10);
  assert.equal(result.lines[0].memberDiscount, 4.5);
  assert.equal(result.lines[0].net, 85.5);
  assert.equal(result.subtotal, 100);
  assert.equal(result.discount, 14.5);
  assert.equal(result.total, 85.5);
});

test("rejects an unknown product", () => {
  assert.throws(
    () => calculateOrder([{ productId: "missing", quantity: 1 }], inventory()),
    { message: "Unknown product: missing" },
  );
});

test("rejects zero and negative quantities", async (t) => {
  for (const quantity of [0, -1]) {
    await t.test(`quantity ${quantity}`, () => {
      assert.throws(
        () => calculateOrder([{ productId: "P001", quantity }], inventory()),
        { message: "Quantity must be positive" },
      );
    });
  }
});

test("rejects an order exceeding available stock", () => {
  assert.throws(
    () => calculateOrder([{ productId: "P001", quantity: 21 }], inventory()),
    {
      message:
        "Insufficient stock for Notebook A5: requested 21, available 20",
    },
  );
});
