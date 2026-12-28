import { Component } from '@angular/core';
import { EquipmentList } from './features/equipment/components/equipment-list/equipment-list';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet
  ],
  templateUrl: './app.html'
})
export class App {}