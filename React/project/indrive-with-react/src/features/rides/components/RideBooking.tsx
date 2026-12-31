import { useState } from "react";
import "./RideBooking.css";

function RideBooking() {
  const [pickupLocation, setPickupLocation] = useState<string>("T Nagar");
  const [destination, setDestination] = useState<string>("OMR");
  const [isPremiumRide, setIsPremiumRide] = useState<boolean>(false);
  const [bookingMessage, setBookingMessage] = useState<string>("");
    console.log("Pickup Location:", pickupLocation);
  const rideType = isPremiumRide ? "Car" : "Bike";
  const estimatedFare = isPremiumRide ? 200 : 120;

  function confirmRide() {
    setBookingMessage(
      `Ride booked successfully from ${pickupLocation} to ${destination} by ${rideType} with fair ${estimatedFare}.`
    );
  }

  function togglePremiumRide() {
    setIsPremiumRide(!isPremiumRide);
    setBookingMessage("");
  }

  return (
    <section className="booking-container">
      <h2>Book Your Ride</h2>

      <p>Current Ride Type: {rideType}</p>

      <input
        type="text"
        value={pickupLocation}
        onChange={(e) => setPickupLocation(e.target.value)}
      />

      <h1>{pickupLocation}</h1>

      <input
        type="text"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <img
        src={
          isPremiumRide
            ? "/images/premium-car.png"
            : "/images/bike.png"
        }
        width="120"
        height="100"
        alt="ride"
      />

      <button
        disabled={!pickupLocation.trim() || !destination.trim()}
        onClick={confirmRide}
      >
        Confirm Ride
      </button>

      <button onClick={togglePremiumRide}>
        Toggle Premium Ride
      </button>

      <h3>Estimated Fare: ₹{estimatedFare}</h3>

      <p>{bookingMessage}</p>
    </section>
  );
}

export default RideBooking;
