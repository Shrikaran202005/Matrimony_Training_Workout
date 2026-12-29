import { Inventory } from "./inventory.js";
import { calculateOrder } from "./pricing.js";
import { generateReport } from "./report.js";
import { loadProducts, loadSales, saveProducts } from "./storage.js";
import type { OrderLine } from "./models.js";

function printHelp(): void {
  console.log(`shop-cli commands:
  list                         show all products
  low-stock                    show products that need reordering
  order P001:2 P003:1 [--member]   price an order and deduct stock
  report                       print the sales report`);
}

function main(argv: string[]): void {
  const [command, ...rest] = argv;
  const inventory = new Inventory(loadProducts());

  switch (command) {
    case "list":
      for (const p of inventory.list()) {
        console.log(`${p.id}  ${p.name.padEnd(18)} ${String(p.price).padStart(8)}  stock=${p.stock}`);
      }
      break;
    case "low-stock":
      for (const p of inventory.getLowStock()) {
        console.log(`${p.id}  ${p.name}  stock=${p.stock} (reorder at ${p.reorderLevel})`);
      }
      break;
    case "order": {
      const member = rest.includes("--member");
      const lines: OrderLine[] = rest
        .filter((a) => !a.startsWith("--"))
        .map((a) => {
          const [productId, qty] = a.split(":");
          return { productId: productId ?? "", quantity: Number(qty) };
        });
      const result = calculateOrder(lines, inventory, member ? "member" : "regular");
      for (const l of result.lines) {
        console.log(`${l.name} x${l.quantity}  gross=${l.gross}  bulk=-${l.bulkDiscount}  member=-${l.memberDiscount}  net=${l.net}`);
      }
      console.log(`Subtotal: ${result.subtotal}\nDiscount: ${result.discount}\nTOTAL:    ${result.total}`);
      for (const l of lines) inventory.removeStock(l.productId, l.quantity);
      saveProducts(inventory.list());
      break;
    }
    case "report":
      console.log(generateReport(loadSales()));
      break;
    default:
      printHelp();
  }
}

try {
  main(process.argv.slice(2));
} catch (err) {
  console.error("Error:", (err as Error).message);
  process.exitCode = 1;
}
