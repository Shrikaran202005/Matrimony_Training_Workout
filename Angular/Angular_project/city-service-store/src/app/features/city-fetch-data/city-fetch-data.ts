import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectTotalRequests } from '../../store/selectors/service-request.selectors';


@Component({
  selector: 'app-city-fetch-data',
  imports: [AsyncPipe],
  templateUrl: './city-fetch-data.html',
  styleUrl: './city-fetch-data.css',
})
export class CityFetchData {
  private store = inject(Store);
  totalRequests$ = this.store.select(selectTotalRequests);

}
