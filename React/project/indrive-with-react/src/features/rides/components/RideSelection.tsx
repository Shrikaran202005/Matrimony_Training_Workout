import { useState } from "react";
import RideOptionCard from "./RideOptionCard";
import "./RideSelection.css";
// import SurgeHighlight from "../../services/components/SurgeHighlight";


interface RideOption {
  type: string;
  fare: number;
  image: string;
  rating:number;
}


const rideOptions: RideOption[] = [
  { type: "Bike", fare: 120, rating: 4.5, image: "/images/bike.png" },
  { type: "Auto", fare: 180, rating: 4.5, image: "/images/auto.png" },
  { type: "Cab", fare: 320, rating: 4.5, image: "/images/premium-car.png" },
  { type: "Pink Bike", rating: 4.5, fare: 50, image: "/images/bike.png" },
];


function RideSelection() {
  const [selectedRide, setSelectedRide] = useState<string>("");


  return (
    <section
      className="ride-selection-container"
      style={{ border: "2px orange solid" }}
    >
      <h2>Select Your Ride</h2>


      <div className="ride-grid" style={{ border: "2px black solid" }}>
        {/* @for + track  ->  map() + key */}
        {rideOptions.map((ride) => (
          // <SurgeHighlight key={ride.type} className="ride-card">
            <RideOptionCard
              key={ride.type}
              rideType={ride.type}
              fare={ride.fare}
              image={ride.image}
              rating={ride.rating}
              onRideSelected={setSelectedRide}
            />
          // </SurgeHighlight>
        ))}
      </div>
      <>{console.log("the value of selected ride is ", selectedRide)}</>
      {/* @if  ->  && */}
      {selectedRide && (
        <h3 className="selected-ride">Selected Ride: {selectedRide}</h3>
      )}
    </section>
  );
}


export default RideSelection;
