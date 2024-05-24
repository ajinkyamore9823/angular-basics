import { TestBed } from '@angular/core/testing';

import { EpsDataService } from './eps-data.service';
import { HttpClientModule } from '@angular/common/http';

describe('EpsDataService', () => {
  let service: EpsDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
    });
    service = TestBed.inject(EpsDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
