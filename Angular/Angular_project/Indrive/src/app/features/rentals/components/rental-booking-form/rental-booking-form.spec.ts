import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalBookingForm } from './rental-booking-form';

describe('RentalBookingForm', () => {
  let component: RentalBookingForm;
  let fixture: ComponentFixture<RentalBookingForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentalBookingForm],
    }).compileComponents();

    fixture = TestBed.createComponent(RentalBookingForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
