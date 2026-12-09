import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-rental-location-selector',
  imports: [],
  templateUrl: './rental-location-selector.html',
  styleUrl: './rental-location-selector.css',
})
export class RentalLocationSelector {
   selectedState = signal('');


  selectedCity = signal('');


  cities = computed(() => {
    switch (this.selectedState()) {
      case 'Tamil Nadu':
        return ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'];


      case 'Karnataka':
        return ['Bangalore', 'Mysore', 'Mangalore'];


      case 'Kerala':
        return ['Kochi', 'Trivandrum', 'Kozhikode'];


      default:
        return [];
    }
  });


  updateState(state: string) {
    this.selectedState.set(state);


    this.selectedCity.set('');
  }


  updateCity(city: string) {
    this.selectedCity.set(city);
  }

}
