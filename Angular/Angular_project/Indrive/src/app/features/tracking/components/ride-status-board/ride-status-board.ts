import { Component } from '@angular/core';
import { Tracking } from '../../services/tracking';
import { Observable } from 'rxjs/internal/Observable';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-ride-status-board',
  imports: [AsyncPipe],
  templateUrl: './ride-status-board.html',
  styleUrl: './ride-status-board.css',
})
export class RideStatusBoard {
   liveDriverData$!: Observable<any>;


  constructor(private trackingService: Tracking) {
    this.liveDriverData$ = this.trackingService.getLiveDriverUpdates();
  }
  
}
