// time-difference.pipe.spec.ts
import { TimeDifferencePipe } from './time-difference.pipe';

describe('TimeDifferencePipe', () => {
  let pipe: TimeDifferencePipe;

  beforeEach(() => {
    pipe = new TimeDifferencePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return "NA" for invalid input', () => {
    expect(pipe.transform(NaN)).toBe('NA');
    expect(pipe.transform(null)).toBe('NA');
    expect(pipe.transform(undefined)).toBe('NA');
  });

  it('should return minutes for differences less than an hour', () => {
    const now = Date.now();
    const tenMinutesAgo = now - 10 * 60 * 1000;
    jasmine.clock().mockDate(new Date(now));
    expect(pipe.transform(tenMinutesAgo)).toBe('10 MINS');
  });

  it('should return hours for differences less than a day', () => {
    const now = Date.now();
    const threeHoursAgo = now - 3 * 60 * 60 * 1000;
    jasmine.clock().mockDate(new Date(now));
    expect(pipe.transform(threeHoursAgo)).toBe('3 HRS');
  });

  it('should return days for differences of a day or more', () => {
    const now = Date.now();
    const twoDaysAgo = now - 2 * 24 * 60 * 60 * 1000;
    jasmine.clock().mockDate(new Date(now));
    expect(pipe.transform(twoDaysAgo)).toBe('2 DAYS');
  });

  it('should round down to the nearest whole number', () => {
    const now = Date.now();
    const oneAndHalfHoursAgo = now - 90 * 60 * 1000;
    jasmine.clock().mockDate(new Date(now));
    expect(pipe.transform(oneAndHalfHoursAgo)).toBe('1 HRS');
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });
});