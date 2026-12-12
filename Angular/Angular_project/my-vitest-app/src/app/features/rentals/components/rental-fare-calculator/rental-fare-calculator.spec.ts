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
describe('Rental calcualtor test', () => {
  const component = new RentalFareCalculator();


  it('should calculate fare for 1 day', () => {
    expect(component.calculateFare(1)).toBe(600);
  });


  it('should calculate fare for 3 days', () => {
    expect(component.calculateFare(3)).toBe(1800);
  });


  it('should calculate fare for 5 days', () => {
    expect(component.calculateFare(5)).toBe(3000);
  });
});


