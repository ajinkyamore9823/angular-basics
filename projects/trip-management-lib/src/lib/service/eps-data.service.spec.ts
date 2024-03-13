import { TestBed } from '@angular/core/testing';

import { EpsDataService } from './eps-data.service';

describe('EpsDataService', () => {
  let service: EpsDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EpsDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
