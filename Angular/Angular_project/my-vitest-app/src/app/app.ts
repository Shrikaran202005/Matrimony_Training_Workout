import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RentalFareCalculator } from './features/rentals/components/rental-fare-calculator/rental-fare-calculator';

@Component({
  selector: 'app-root',
  imports: [RentalFareCalculator],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-vitest-app');
}
