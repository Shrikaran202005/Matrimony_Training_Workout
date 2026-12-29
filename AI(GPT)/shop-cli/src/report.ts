// NOTE: works, but it is long, repetitive and hard to read. (Refactor exercise target.)
export function generateReport(sales: any[]): string {
  let out = "";
  out += "===== SALES REPORT =====\n";
  let grand = 0;
  let regTotal = 0;
  let memTotal = 0;
  let regCount = 0;
  let memCount = 0;
  const cats: any = {};
  const prods: any = {};
  for (let i = 0; i < sales.length; i++) {
    const s = sales[i];
    grand = grand + s.total;
    if (s.customer == "regular") {
      regTotal = regTotal + s.total;
      regCount = regCount + 1;
    } else {
      if (s.customer == "member") {
        memTotal = memTotal + s.total;
        memCount = memCount + 1;
      }
    }
    for (let j = 0; j < s.items.length; j++) {
      const it = s.items[j];
      if (cats[it.category] == undefined) {
        cats[it.category] = 0;
      }
      cats[it.category] = cats[it.category] + it.qty * it.unitPrice;
      if (prods[it.name] == undefined) {
        prods[it.name] = 0;
      }
      prods[it.name] = prods[it.name] + it.qty;
    }
  }
  out += "Orders: " + sales.length + "\n";
  out += "Revenue: " + grand.toFixed(2) + "\n";
  if (sales.length > 0) {
    out += "Average order: " + (grand / sales.length).toFixed(2) + "\n";
  } else {
    out += "Average order: 0.00\n";
  }
  out += "\n-- By customer type --\n";
  out += "regular: " + regCount + " orders, " + regTotal.toFixed(2) + "\n";
  out += "member: " + memCount + " orders, " + memTotal.toFixed(2) + "\n";
  out += "\n-- Gross sales by category --\n";
  const catNames = Object.keys(cats);
  catNames.sort();
  for (let k = 0; k < catNames.length; k++) {
    out += catNames[k] + ": " + cats[catNames[k]].toFixed(2) + "\n";
  }
  out += "\n-- Best seller --\n";
  let best = "";
  let bestQty = 0;
  const prodNames = Object.keys(prods);
  for (let k = 0; k < prodNames.length; k++) {
    if (prods[prodNames[k]] > bestQty) {
      bestQty = prods[prodNames[k]];
      best = prodNames[k];
    }
  }
  if (best == "") {
    out += "none\n";
  } else {
    out += best + " (" + bestQty + " units)\n";
  }
  return out;
}
