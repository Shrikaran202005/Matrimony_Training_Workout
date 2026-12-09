import { Component, computed, effect, Input, input,  SimpleChanges } from '@angular/core';


@Component({
  selector: 'app-service-estimate-card',
  imports: [],
  templateUrl: './service-estimate-card.html',
  styleUrl: './service-estimate-card.css',
})
export class ServiceEstimateCard {
  /*lifecycle logic without signal*/
   @Input() serviceType = '';


  estimatedPrice = 0;


  //Angular calls ngOnChanges() when the input receives its initial value
  // and when Angular detects a subsequent change to that input.
  //ngOnChanges() responds to changes in Angular inputs, not every property change inside the component.
  ngOnChanges(changes: SimpleChanges) {
  //changes['serviceType'] lets you inspect the previous value, current value, and whether it is the first change.
    console.log('ngOnChanges Triggered');


   console.log(changes['serviceType']);


    switch (this.serviceType) {
      case 'Electrician':
        this.estimatedPrice = 500;
        break;


      case 'Plumber':
        this.estimatedPrice = 700;
        break;


      case 'Cleaner':
        this.estimatedPrice = 400;
        break;


      case 'Painter':
        this.estimatedPrice = 1000;
        break;


      default:
        this.estimatedPrice = 0;
    }
  }
  /*same logic with signal*/
//   serviceType = input<string>('');


//   estimatedPrice = computed(() => {
//     switch (this.serviceType()) {
//       case 'Electrician':
//         return 500;


//       case 'Plumber':
//         return 700;


//       case 'Cleaner':
//         return 400;


//       case 'Painter':
//         return 1000;


//       default:
//         return 0;
//     }
//   });


//   constructor() {
//     effect(() => {
//       console.log('Service Changed');


//       console.log(this.serviceType());
//     });
//   }
}


