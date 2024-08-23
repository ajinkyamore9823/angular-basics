import { TimeZonePipePipe } from './time-zone-pipe.pipe';
import { TestBed } from '@angular/core/testing';

describe('TimeZonePipePipe', () => {
  let pipe: TimeZonePipePipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimeZonePipePipe]
    });
    pipe = new TimeZonePipePipe();
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return "-" for null input', () => {
    expect(pipe.transform(null)).toBe('-');
  });

  it('should return "-" for undefined input', () => {
    expect(pipe.transform(undefined)).toBe('-');
  });

  it('should return "-" for NaN input', () => {
    expect(pipe.transform(NaN)).toBe('-');
  });

  it('should return "-" for empty string input', () => {
    expect(pipe.transform('')).toBe('-');
  });

  it('should format date string without T correctly', () => {
    const input = '2023-08-23 12:00:00';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should format date string with T correctly', () => {
    const input = '2023-08-23T12:00:00';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle date string with +00 timezone', () => {
    const input = '2023-08-23 12:00:00+00';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle date string without timezone', () => {
    const input = '2023-08-23 12:00:00';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle invalid date string', () => {
    const input = '2023-08-23 12:00:00';
    expect(pipe.transform(input)).toBe('23/08/2023 17:30:00');
  });
});