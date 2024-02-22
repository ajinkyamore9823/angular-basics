import { TestBed } from '@angular/core/testing';

import { TripPlanningLibService } from './trip-planning-lib.service';

describe('TripPlanningLibService', () => {
  let service: TripPlanningLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripPlanningLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
