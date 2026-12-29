# shop-cli

A tiny inventory and ordering command-line tool written in Node.js + TypeScript.

## Setup
```
npm install
```

## Commands
```
npm start -- list
npm start -- low-stock
npm start -- order P001:2 P003:1            # regular customer
npm start -- order P001:2 --member          # member customer
npm start -- report
npm start -- export --format csv            # export products to CSV
npm run typecheck
npm test
```

## Pricing rules
- 10 or more units of the same product -> 10% off that line
- Members get an extra 5% off the discounted line

## Data
- `data/products.json` - product catalogue and stock levels
- `data/sales.json` - past sales (used by the report)
