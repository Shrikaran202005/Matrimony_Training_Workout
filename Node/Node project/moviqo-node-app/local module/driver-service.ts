const { calculateFare } = require("./ride-utils");


function calculateDriverEarnings() {
  const fare = calculateFare(20);
 // console.log("Driver Earnings Based On Fare:", fare);
  return `Driver Earnings: ${fare}\n`; // return a string
}


module.exports = {
  calculateDriverEarnings,
};
