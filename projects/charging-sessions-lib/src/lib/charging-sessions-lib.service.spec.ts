import { TestBed } from '@angular/core/testing';

import { ChargingSessionsLibService } from './charging-sessions-lib.service';

describe('ChargingSessionsLibService', () => {
  let service: ChargingSessionsLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChargingSessionsLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
