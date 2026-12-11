import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalFareCalculator } from './rental-fare-calculator';

describe('RentalFareCalculator', () => {
  let component: RentalFareCalculator;
  let fixture: ComponentFixture<RentalFareCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentalFareCalculator],
    }).compileComponents();

    fixture = TestBed.createComponent(RentalFareCalculator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  
});
