"use strict";
// // // Banking System Example using all primitive types
const x = {
    id: 105,
    name: "Sudha",
    role: "Developer",
    experience: 5, // years
    // isactive:false
};
console.log("Dynamic Employee:", x);
//you can create product1 without productype also. but if you want to restrict that only these properties should be there with
//product1 object then you need to create your own type defining what are all the ppties and its datatype. that is the main use of object types
const product1 = {
    productId: 201,
    productName: "Laptop",
    price: 1200,
};
console.log("Product (Type):", product1);
const product2 = {
    productId: 202,
    productName: "Smartphone",
    price: 800,
};
console.log("Product (Interface):", product2);
