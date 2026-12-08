import { inject } from '@angular/core/primitives/di';
import { CanActivateFn, Router } from '@angular/router';
import { CityState } from '../../shared/services/city-state';

export const cityAccessGuard: CanActivateFn = () => {
  console.log('Guard Executed');


  const cityState = inject(CityState);
  const router = inject(Router);
  

  console.log('Selected City:', cityState.selectedCity());


  if (cityState.selectedCity()!='City is yet to be selected') {
    return true;
  }


  return router.createUrlTree(['/service-dashboard']);
  //''  UrlTree for / Dashboard navigation blocked; redirect to home

};
