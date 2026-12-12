import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { RentalFareCalculator } from './features/rentals/components/rental-fare-calculator/rental-fare-calculator';
import { ServiceRequestDashboard } from './features/services/components/service-request-dashboard/service-request-dashboard';

@Component({
  selector: 'app-root',
  imports: [ServiceRequestDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-vitest-app');
}
