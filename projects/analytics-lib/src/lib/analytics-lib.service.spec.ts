import { TestBed } from '@angular/core/testing';

import { AnalyticsLibService } from './analytics-lib.service';

describe('AnalyticsLibService', () => {
  let service: AnalyticsLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnalyticsLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
