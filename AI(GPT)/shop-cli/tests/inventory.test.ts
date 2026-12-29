import assert from "node:assert/strict";
import test from "node:test";
import { Inventory } from "../src/inventory.js";

const makeInventory = () =>
  new Inventory([
    {
      id: "P001",
      name: "Notebook A5",
      category: "stationery",
      price: 10,
      stock: 5,
      reorderLevel: 5,
    },
    {
      id: "P002",
      name: "Pen",
      category: "stationery",
      price: 2,
      stock: 6,
      reorderLevel: 5,
    },
  ]);

test("includes products whose stock equals the reorder level", () => {
  const inventory = makeInventory();

  assert.deepEqual(
    inventory.getLowStock().map((product) => product.id),
    ["P001"],
  );
});

test("rejects stock changes for an unknown product", () => {
  const inventory = makeInventory();

  assert.throws(() => inventory.addStock("missing", 1), {
    message: "Unknown product: missing",
  });
  assert.throws(() => inventory.removeStock("missing", 1), {
    message: "Unknown product: missing",
  });
});

test("rejects zero and negative stock change quantities", () => {
  const inventory = makeInventory();

  for (const quantity of [0, -1]) {
    assert.throws(() => inventory.addStock("P001", quantity), {
      message: "Quantity must be positive",
    });
    assert.throws(() => inventory.removeStock("P001", quantity), {
      message: "Quantity must be positive",
    });
  }
});

test("rejects removing more stock than is available", () => {
  const inventory = makeInventory();

  assert.throws(() => inventory.removeStock("P001", 6), {
    message: "Insufficient stock for Notebook A5: requested 6, available 5",
  });
  assert.equal(inventory.getProduct("P001")?.stock, 5);
});
