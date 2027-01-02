import './App.css'
import Home from './features/home/Home'
import FareSummary from './features/rides/components/FareSummary'
import NearbyDrivers from './features/rides/components/NearbyDrivers'
import RideBooking from './features/rides/components/RideBooking'
import RideSelection from './features/rides/components/RideSelection'

function App() {
  return(
    <>
   <Home/>
   <RideBooking/>
   <RideSelection/>
   <NearbyDrivers/>
   <FareSummary/>
   </>
  )
}

export default App
