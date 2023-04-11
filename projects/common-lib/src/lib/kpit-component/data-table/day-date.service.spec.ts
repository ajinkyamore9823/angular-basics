import { TestBed } from '@angular/core/testing';
import { DayDateService } from 'projects/common-lib/src/public-api';


describe('DayDateService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DayDateService = TestBed.get(DayDateService);
    expect(service).toBeTruthy();
  });
});
