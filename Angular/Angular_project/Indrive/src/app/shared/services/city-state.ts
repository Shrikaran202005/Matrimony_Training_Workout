import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CityState {
  selectedCity = signal('City is yet to be selected');


  updateCity(city: string) {
    this.selectedCity.set(city);
  }
  
}
