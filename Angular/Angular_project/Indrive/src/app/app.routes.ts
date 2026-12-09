import { Routes } from '@angular/router';
import { RideSelection } from './features/rides/components/ride-selection/ride-selection';
import { Home } from './features/home/pages/home/home';
import { RideHistory } from './features/rides/components/ride-history/ride-history';
import { RideHistoryDetailsPage } from './features/rides/pages/ride-history-details-page/ride-history-details-page';
import { DriverApiDemo } from './features/drivers/components/driver-api-demo/driver-api-demo';
import { cityAccessGuard } from './core/guards/city-access-guard';
import { NearbyDrivers } from './features/rides/components/nearby-drivers/nearby-drivers';
import { RentalBookingForm } from './features/rentals/components/rental-booking-form/rental-booking-form';
import { RentalLocationSelector } from './features/rentals/components/rental-location-selector/rental-location-selector';
import { ServiceSelector } from './features/services/components/service-selector/service-selector';
// import { NearbyDrivers } from './features/rides/components/nearby-drivers/nearby-drivers';
// import { ServiceDashboard } from './features/dashboard/components/service-dashboard/service-dashboard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },


  {
    path: 'home',
    component: Home,
  },


  {
    path: 'rides',
    component: RideSelection,
  },
  {
    path: 'drivers',
    component: NearbyDrivers,
    canActivate: [cityAccessGuard],
  },
  
  // {
  //   path: 'drivers',
  //   loadComponent: () => import('./features/rides/components/nearby-drivers/nearby-drivers').then(m => m.NearbyDrivers),
  // },

  {
    path:'service-dashboard',
    loadComponent: () => import('./features/dashboard/components/service-dashboard/service-dashboard').then(m => m.ServiceDashboard)
  },
  {
    path: 'ride-history',
    component:RideHistory,
  },


  {
    path: 'ride-history/:id',
    component: RideHistoryDetailsPage,
  },

  {
    path: 'driver-api',
    component: DriverApiDemo,
  },
  {
    path: 'live-tracking',


    loadComponent: () =>
      import('./features/tracking/components/live-driver-tracker/live-driver-tracker').then(
        (m) => m.LiveDriverTracker,
      ),
  },
  {
    path: 'ride-status-board',


    loadComponent: () =>
      import('./features/tracking/components/ride-status-board/ride-status-board').then(
        (m) => m.RideStatusBoard,
      ),
  },
   {
    path: 'nearby-driver-count',


    loadComponent: () =>
      import('./features/tracking/components/nearby-driver-counter/nearby-driver-counter').then(
        (m) => m.NearbyDriverCounter,
      ),
  },
 {
    path: 'rental-booking',
    component: RentalBookingForm,
  },
   {
    path: 'rental-location-selector',
    component: RentalLocationSelector,
  },
   {
    path: 'service-selector',
    component: ServiceSelector,
  },
  
  

];

