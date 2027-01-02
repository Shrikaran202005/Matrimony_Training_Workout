import { useEffect, useState } from "react";
import {surgeLevel,titleCase} from "../../shared/utils/commonfunctionalities";
import "./FareSummary.css";
const customerName:string = "sudhavalli parthasarathy";
const totalFare:any = "108.567";
const rideStatus: string = "ride confirmed";

function FareSummary() {
  const [rideDate] = useState(() => new Date());
  const [liveFare, setLiveFare] = useState(100);


  useEffect(() => {
    let count = 0;
    const timer = setInterval(() => {
      count++;
      setLiveFare(100 + count * 20);
    }, 2000);


    return () => clearInterval(timer); // cleanup
  }, []);


  return (
    <section className="fare-container container py-4">
      <h2>Fare Summary</h2>
      <div className="fare-card">
        <p>Customer: {titleCase(customerName)}</p>
        <p>
          Total Fare:{" "}
          {totalFare.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          })}
        </p>
        <p>
          Ride Date:{" "}
          {rideDate.toLocaleDateString("en-IN", { dateStyle: "full" })}
        </p>
        <p>
          Ride Time:{" "}
          {rideDate.toLocaleTimeString("en-IN", { timeStyle: "short" })}
        </p>
        <p>Ride Status: {rideStatus.toUpperCase()}</p>
        <p>Surge Category for the live Fare: {surgeLevel(liveFare)}</p>
        <p>Live Fare: {liveFare}</p>
      </div>
    </section>
  );
}


export default FareSummary;
