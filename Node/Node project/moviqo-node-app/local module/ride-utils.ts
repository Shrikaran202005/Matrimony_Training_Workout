function calculateFare(distance: number): number {
  return distance * 15;
}


function generateBookingId(): string {
  return `MOVI-${Date.now()}`;
  //Math.random()
}


module.exports = {
  calculateFare,
  generateBookingId,
};
