import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { cityAccessGuard } from './city-access-guard';

describe('cityAccessGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => cityAccessGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
