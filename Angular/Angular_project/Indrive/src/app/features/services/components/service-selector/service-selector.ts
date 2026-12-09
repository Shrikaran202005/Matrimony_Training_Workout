import { Component } from '@angular/core';
import { ServiceEstimateCard } from '../service-estimate-card/service-estimate-card';

@Component({
  selector: 'app-service-selector',
  imports: [ServiceEstimateCard],
  templateUrl: './service-selector.html',
  styleUrl: './service-selector.css',
})
export class ServiceSelector {
   // constructor(){
  //   console.log("constructor invoked")
  // }
  // ngOnInit(){
  //   console.log("ng on init invoked")
  // }
  // ngOnChanges(){
  //   console.log("ng on changes invoked")
  // }
  // ngOnDestroy(){
  //   console.log("ngOnDestory invoked")
  // }
  selectedService = '';


  updateService(service: string) {
    this.selectedService = service;
  }

}
