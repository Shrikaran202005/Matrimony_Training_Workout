import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectTotalRequests } from '../../store/selectors/service-request.selectors';
import { requestElectricity, requestGarbage, requestWater } from '../../store/action/service-request.actions';

@Component({
  selector: 'app-city-service-dashboard',
  imports: [CommonModule],
  templateUrl: './city-service-dashboard.html',
  styleUrl: './city-service-dashboard.css',
})
export class CityServiceDashboard { 
  private store = inject(Store);
  totalRequests$ =
    this.store.select(
      selectTotalRequests
    );


  requestWater() {

    this.store.dispatch(
      requestWater()
    );

  }

  requestElectricity() {

    this.store.dispatch(
      requestElectricity()
    );


  }

  requestGarbage() {

    this.store.dispatch(
      requestGarbage()
    );

  }
}
