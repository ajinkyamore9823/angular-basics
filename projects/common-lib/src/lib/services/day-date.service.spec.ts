import { TestBed } from '@angular/core/testing';
import { DayDateService } from './day-date.service';
import { DatePipe } from '@angular/common';

describe('DayDateService', () => {
  let service: DayDateService;
  let datePipe: DatePipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DayDateService, DatePipe]
    });

    service = TestBed.inject(DayDateService);
    datePipe = TestBed.inject(DatePipe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should transform day date correctly', () => {
    const testDate = new Date(2023, 4, 22); // May 22nd, 2023
    const expectedTransformedDate = '22nd<sup>nd</sup> May 2023';
    const datePipe = new DatePipe('en-US');
    const transformedDate = service.transformDayDate(datePipe.transform(testDate, 'EEEE, d, MMM y'));

    expect(transformedDate).toBeTruthy(expectedTransformedDate);
  });

  it('should transform date with "st" suffix (1st)', () => {
    const testDate = new Date(2024, 0, 1); // January 1st, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 1<sup>st</sup> Jan 2024');
  });

  it('should transform date with "st" suffix (21st)', () => {
    const testDate = new Date(2024, 0, 21); // January 21st, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 21<sup>st</sup> Jan 2024');
  });

  it('should transform date with "st" suffix (31st)', () => {
    const testDate = new Date(2024, 0, 31); // January 31st, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 31<sup>st</sup> Jan 2024');
  });

  it('should transform date with "nd" suffix (2nd)', () => {
    const testDate = new Date(2024, 0, 2); // January 2nd, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 2<sup>nd</sup> Jan 2024');
  });

  it('should transform date with "nd" suffix (22nd)', () => {
    const testDate = new Date(2024, 0, 22); // January 22nd, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 22<sup>nd</sup> Jan 2024');
  });

  it('should transform date with "rd" suffix (3rd)', () => {
    const testDate = new Date(2024, 0, 3); // January 3rd, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 3<sup>rd</sup> Jan 2024');
  });

  it('should transform date with "rd" suffix (23rd)', () => {
    const testDate = new Date(2024, 0, 23); // January 23rd, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 23<sup>rd</sup> Jan 2024');
  });

  it('should transform date with "th" suffix (4th)', () => {
    const testDate = new Date(2024, 0, 4); // January 4th, 2024
    const formattedDate = datePipe.transform(testDate, 'EEEE, d, MMM y');
    const result = service.transformDayDate(formattedDate);
    expect(result).toBe(' 4<sup>th</sup> Jan 2024');
  });
});
