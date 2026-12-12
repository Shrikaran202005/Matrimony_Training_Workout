import { Component } from '@angular/core';

@Component({
  selector: 'app-rental-fare-calculator',
  imports: [],
  templateUrl: './rental-fare-calculator.html',
  styleUrl: './rental-fare-calculator.css',
})
export class RentalFareCalculator {
  calculateFare(days: number): number {
    return days * 600;
  }
}
