const {
  calculateFare,
  generateBookingId,
} = require("../Local module/ride-utils");


function createRide() {
  const fare = calculateFare(20);
 // console.log("Ride Fare :", fare);
  //console.log("Booking Id :", generateBookingId());


  return `Ride Fare: ${fare}\n - Booking id: ${generateBookingId()}`; // return a string
}


module.exports = {
  createRide,
};
