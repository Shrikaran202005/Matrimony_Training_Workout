import { TestBed } from '@angular/core/testing';

import { CityState } from './city-state';

describe('CityState', () => {
  let service: CityState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CityState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
