import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { rentalDateValidator } from '../../../../shared/validator/rental-date.validator';

@Component({
  selector: 'app-rental-booking-form',
  imports: [ReactiveFormsModule],
  templateUrl: './rental-booking-form.html',
  styleUrl: './rental-booking-form.css',
})
export class RentalBookingForm {
  isSubmitted = false;

  selectedFile: File | null = null;

  rentalBookingForm = new FormGroup(
    {
      customerName: new FormControl('', [Validators.required, Validators.minLength(3)]),

      mobileNumber: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{10}$')]),

      vehicleType: new FormControl('', [Validators.required]),

      pickupDate: new FormControl('', [Validators.required]),

      returnDate: new FormControl('', [Validators.required]),

      rentalCity: new FormControl('', [Validators.required]),

      governmentId: new FormControl(''),

      purpose: new FormControl('', [Validators.required, Validators.minLength(10)]),
    },
    {
      validators: rentalDateValidator, // Custom validator for date validation
    },
  );

  // Government document selection
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  submitRental() {
    console.log('submit rental');
    this.isSubmitted = true;

    if (this.rentalBookingForm.valid) {
      console.log('Rental Booking Submitted', this.rentalBookingForm.value);

      alert('Rental Booking Submitted Successfully');
    } else {
      console.log(this.rentalBookingForm);
    }
  }
}