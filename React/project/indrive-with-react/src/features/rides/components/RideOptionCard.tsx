import SurgeHighlight from "../../services/components/SurgeHighlight";
import "./RideOptionCard.css";


// The shape of the props. TypeScript checks the parent passes exactly these
interface RideOptionCardProps {
  rideType: string;
  fare: number;
  image: string;
  rating:number
  onRideSelected: (rideType: string) => void; // a function prop (Angular: output)
}


function RideOptionCard({
  rideType,
  fare,
  image,
  rating,
  onRideSelected,
}: RideOptionCardProps) {
  return (
    <SurgeHighlight className="ride-card">
      <div className="ride-card">
        <img src={image} width="120" alt={rideType} />
        <h3>{rideType}</h3>
        <p>Estimated Fare: ₹{fare}</p>
        <p>Rating: {rating}</p>
      </div>
      <button onClick={() => onRideSelected(rideType)}>Select Ride</button>
    </SurgeHighlight>
  )
}


export default RideOptionCard;
