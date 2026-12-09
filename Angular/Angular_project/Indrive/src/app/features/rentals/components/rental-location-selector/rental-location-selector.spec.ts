import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalLocationSelector } from './rental-location-selector';

describe('RentalLocationSelector', () => {
  let component: RentalLocationSelector;
  let fixture: ComponentFixture<RentalLocationSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentalLocationSelector],
    }).compileComponents();

    fixture = TestBed.createComponent(RentalLocationSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
