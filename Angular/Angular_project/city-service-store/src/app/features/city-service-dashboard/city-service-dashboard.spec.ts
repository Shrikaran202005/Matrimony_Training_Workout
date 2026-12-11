import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityServiceDashboard } from './city-service-dashboard';

describe('CityServiceDashboard', () => {
  let component: CityServiceDashboard;
  let fixture: ComponentFixture<CityServiceDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityServiceDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(CityServiceDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
