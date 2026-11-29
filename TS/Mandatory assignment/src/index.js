"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const OrderService_1 = require("./OrderService");
const utils_1 = require("./utils");
const products = [
    { id: 101, name: "Laptop", price: 1200 },
    { id: 102, name: "Mouse", price: 25 },
    { id: 103, name: "Keyboard", price: 75 },
    { id: 104, name: "Monitor", price: 300 }
];
const orderService = new OrderService_1.OrderService();
try {
    const myOrder = orderService.createOrder(products);
    console.log("--- New Order Created ---");
    console.log(myOrder);
    const total = orderService.calculateTotal(myOrder);
    console.log(`\nOriginal Total: $${total}`);
    const totalWithDiscount = orderService.applyDiscount(myOrder, 15); // 15% 
    console.log(`Total after 15% discount: $${totalWithDiscount}`);
    const totalWithoutDiscountParameter = orderService.applyDiscount(myOrder);
    console.log(`Total with no discount parameter passed: $${totalWithoutDiscountParameter}`);
    const minPriceThreshold = 100;
    const expensiveItems = (0, utils_1.filterExpensiveProducts)(products, minPriceThreshold);
    console.log(`\n--- Expensive Products (>= $${minPriceThreshold}) ---`);
    console.log(expensiveItems);
}
catch (error) {
    console.error(error.message);
}
