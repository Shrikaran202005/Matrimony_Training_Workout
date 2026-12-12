import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceRequestDashboard } from './service-request-dashboard';

describe('ServiceRequestDashboard', () => {
  let component: ServiceRequestDashboard;
  let fixture: ComponentFixture<ServiceRequestDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceRequestDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceRequestDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
