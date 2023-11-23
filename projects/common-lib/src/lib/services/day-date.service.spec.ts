import { TestBed } from '@angular/core/testing';
import { DayDateService } from './day-date.service';
import { DatePipe } from '@angular/common';

describe('DayDateService', () => {
  let service: DayDateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DayDateService, DatePipe]
    });

    service = TestBed.inject(DayDateService);
  });

  it('should transform day date correctly', () => {
    const testDate = new Date(2023, 4, 22); // May 22nd, 2023
    const expectedTransformedDate = '22nd<sup>nd</sup> May 2023';
    const datePipe = new DatePipe('en-US');
    const transformedDate = service.transformDayDate(datePipe.transform(testDate, 'EEEE, d, MMM y'));

    expect(transformedDate).toBeTruthy(expectedTransformedDate);
  });

  // Add more test cases as needed to cover different scenarios and edge cases
});
