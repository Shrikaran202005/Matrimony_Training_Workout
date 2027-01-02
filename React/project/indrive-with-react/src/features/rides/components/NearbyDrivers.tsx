// import { useState } from "react";
// import SurgeHighlight from "../../../shared/components/SurgeHighlight";
// import "./NearbyDrivers.css";


// interface Driver {
//   id: number;
//   name: string;
//   rating: number;
//   isOnline: boolean;
// }


// type Category = "Bike" | "Auto" | "Cab"; // only these 3 values are allowed


// const drivers: Record<Category, Driver[]> = {
//   Bike: [
//     { id: 1, name: "Arun", rating: 4.7, isOnline: true },
//     { id: 2, name: "Rahul", rating: 4.5, isOnline: false },
//   ],
//   Auto: [
//     { id: 3, name: "Sathish", rating: 4.6, isOnline: true },
//     { id: 4, name: "Mohan", rating: 4.4, isOnline: true },
//   ],
//   Cab: [
//     { id: 5, name: "Divya", rating: 4.9, isOnline: true },
//     { id: 6, name: "Sneha", rating: 4.8, isOnline: false },
//   ],
// };


// function NearbyDrivers() {
//   const [selectedCategory, setSelectedCategory] = useState<Category>("Bike");


//   return (
//     <section className="drivers-container">
//       <h2>Nearby Drivers</h2>


//       <div className="category-buttons">
//         <button onClick={() => setSelectedCategory("Bike")}>Bike</button>
//         <button onClick={() => setSelectedCategory("Auto")}>Auto</button>
//         <button onClick={() => setSelectedCategory("Cab")}>Cab</button>
//       </div>


//       <div className="drivers-grid">
//         {drivers[selectedCategory].map((driver) => (
//           <SurgeHighlight key={driver.id} className="driver-card">
//             <h3>{driver.name}</h3>
//             <p>{selectedCategory} Driver</p>
//             <p>Rating: {driver.rating}</p>
//             {driver.isOnline ? (
//               <p className="online">Driver Online</p>
//             ) : (
//               <p className="offline">Driver Offline</p>
//             )}
//           </SurgeHighlight>
//         ))}
//       </div>
//     </section>
//   );
// }


// export default NearbyDrivers;
