import { AbstractControl, ValidationErrors } from '@angular/forms';


export function rentalDateValidator(control: AbstractControl): ValidationErrors | null {
  const pickupDate = control.get('pickupDate')?.value;


  const returnDate = control.get('returnDate')?.value;
  const today = new Date();
  today.setHours(0, 0, 0, 0);


  if (pickupDate && returnDate && new Date(returnDate) < new Date(pickupDate)) {
    return {
      invalidRentalDate: true,
    };
  }
  if (pickupDate && new Date(pickupDate + 'T00:00:00') < today) {
    return {
      invalidPickupDate: true,
    };
  }

  return null;
}
