import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CityFetchData } from './features/city-fetch-data/city-fetch-data';
import { CityServiceDashboard } from './features/city-service-dashboard/city-service-dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CityServiceDashboard,CityFetchData],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('city-service-store');
}
