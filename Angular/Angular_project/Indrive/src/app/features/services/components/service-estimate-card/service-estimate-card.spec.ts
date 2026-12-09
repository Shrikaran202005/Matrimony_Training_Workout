import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceEstimateCard } from './service-estimate-card';

describe('ServiceEstimateCard', () => {
  let component: ServiceEstimateCard;
  let fixture: ComponentFixture<ServiceEstimateCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceEstimateCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceEstimateCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
