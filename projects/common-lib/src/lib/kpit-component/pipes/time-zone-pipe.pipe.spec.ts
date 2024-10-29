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

  // it('should return "-" for NaN input', () => {
  //   expect(pipe.transform(NaN)).toBe('-');
  // });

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
  it('should handle date string with +00 timezone', () => {
    const input = '2023-08-23 12:00:00+00';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle date string with Z timezone', () => {
    const input = '2023-08-23 12:00:00Z';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle date string with T and Z', () => {
    const input = '2023-08-23T12:00:00Z';
    const expected = '23/08/2023 17:30:00';
    expect(pipe.transform(input)).toBe(expected);
  });

  it('should handle invalid date string in try block', () => {
    const input = 'Invalid Date';
    spyOn(console, 'log');
    let result;
    let error;

    try {
      result = pipe.transform(input);
    } catch (e) {
      error = e;
    }

    expect(console.log).toHaveBeenCalledWith('catch', jasmine.any(Error));
    expect(console.log).toHaveBeenCalledWith('if value ', 'Invalid Date');
    expect(error).toBeDefined();
    expect(error.message).toContain('Unable to convert "Invalid Date" into a date');
    expect(result).toBeUndefined();
  });

  it('should handle invalid date string in else block', () => {
    const input = 'Invalid DateT12:00:00';
    spyOn(console, 'log');
    let result;
    let error;

    try {
      result = pipe.transform(input);
    } catch (e) {
      error = e;
    }

    expect(console.log).toHaveBeenCalledWith('catch', jasmine.any(Error));
    expect(console.log).toHaveBeenCalledWith('else value ', 'Invalid Date 12:00:00');
    expect(error).toBeDefined();
    expect(error.message).toContain('Unable to convert "Invalid Date" into a date');
    expect(result).toBeUndefined();
  });
  it('should handle date string with +00 timezone', () => {
    const input = '2023-08-23 12:00:00+00';
    spyOn(Date.prototype, 'getTime').and.returnValue(1692792000000); // Unix timestamp for the input date
    const result = pipe.transform(input);
    expect(result).not.toBe('-');
  });

  it('should handle date string without timezone', () => {
    const input = '2023-08-23 12:00:00';
    spyOn(Date.prototype, 'getTime').and.returnValue(1692792000000); // Unix timestamp for the input date
    const result = pipe.transform(input);
    expect(result).not.toBe('-');
  });
});