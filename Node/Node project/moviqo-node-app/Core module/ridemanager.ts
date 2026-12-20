const fs = require("fs");
//import fs from 'fs';
const util = require("util");
const { URL } = require("url");


function getRideDetails(): string {
   
  return fs.readFileSync("./ride.txt", "utf-8"); //blocking code
}


function getRideId(trackingUrl: string): string | null {
  const url = new URL(trackingUrl);


  return "Ride id=" + url.searchParams.get("rideId");
}


function formatRideDetails() {
  // const ride = {
  //   rideId: 101,
  //   customer: "Priya",
  //   driver: "Ravi",
  //   fare: 350,
  // };


  // return util.inspect(ride, {
  //   colors: true,
  //   depth: null,
  // });


  const ride = {
    id: 101,
    customer: {
      name: "John",
      address: {
        city: "Chennai",
        pincode: 600001,
      },
    },
  };


  console.log(
    util.inspect(ride, {
      colors: false,
      depth: 0,
      // depth: null, //depth: null tells Node.js, "Don't hide nested objects. Show me the complete object structure."
    }),
  );
}
// module.exports = {
//   getRideDetails,
//   getRideId,
//   formatRideDetails
// };
// console.log(getRideId("http://localhost:3000/track?rideId=101"))
// formatRideDetails();


// console.log(getRideDetails())
console.log(getRideId("http://localhost:3000/track?rideId=101"));
