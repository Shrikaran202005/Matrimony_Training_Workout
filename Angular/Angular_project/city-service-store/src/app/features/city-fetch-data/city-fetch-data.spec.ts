import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityFetchData } from './city-fetch-data';

describe('CityFetchData', () => {
  let component: CityFetchData;
  let fixture: ComponentFixture<CityFetchData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityFetchData],
    }).compileComponents();

    fixture = TestBed.createComponent(CityFetchData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
