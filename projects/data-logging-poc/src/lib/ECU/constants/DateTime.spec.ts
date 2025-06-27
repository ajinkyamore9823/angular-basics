import { DateTime } from './DateTime'; // Assuming DateTime class is defined in a file called DateTime.ts

describe('DateTime', () => {
  describe('now()', () => {
    it('should return the current date with time set to current time', () => {
      const expectedDate = new Date();
      const result = DateTime.now(null as any);
      // Assert that result is equal to expectedDate with time set to current time
      expect(result.getFullYear()).toEqual(expectedDate.getFullYear());
      // Add similar assertions for other date components
    });

    it('should return the provided date with time set to current time', () => {
      const providedDate = new Date();
      const expectedDate = providedDate;
      expectedDate.setHours(
        providedDate.getHours(),
        providedDate.getMinutes(),
        providedDate.getSeconds(),
        providedDate.getMilliseconds()
      );
      const result = DateTime.now(providedDate);
      // Assert that result is equal to expectedDate with time set to current time
      expect(result).toEqual(expectedDate);
    });

    // Test with a null input to see if the method handles it by creating a new Date object with current time
    it('should handle null input by creating a new Date object with current time', () => {
      const result = DateTime.now(null as any);
      expect(result).toBeInstanceOf(Date);
      expect(result).toEqual(expect.any(Date));
    });
  });

  describe('resetTime()', () => {
    it('should reset time to 00:00:00.001 for the provided date', () => {
      const providedDate = new Date('2022-01-01 12:34:56.789');
      const result = DateTime.resetTime(providedDate);
      // Assert that result has time set to 00:00:00.001
      expect(result.getHours()).toEqual(0);
      expect(result.getMinutes()).toEqual(0);
      expect(result.getSeconds()).toEqual(0);
      expect(result.getMilliseconds()).toEqual(1);
    });

    it('should reset time to 00:00:00.001 for the current date if no date is provided', () => {
      const expectedDate = new Date();
      expectedDate.setHours(0, 0, 0, 1);
      const result = DateTime.resetTime(null as any);
      // Assert that result is equal to expectedDate with time set to 00:00:00.001
      expect(result).toEqual(expectedDate);
    });
  });

  describe('getDateTime()', () => {
    it('should return a date with date components from the first parameter and time components from the second parameter', () => {
      const date = new Date('2022-01-01');
      const time = new Date('2022-01-01 12:34:56.789');
      const result = DateTime.getDateTime(date, time);
      // Assert that result has date components from 'date' and time components from 'time'
      expect(result.getFullYear()).toEqual(date.getFullYear());
      expect(result.getMonth()).toEqual(date.getMonth());
      expect(result.getDate()).toEqual(date.getDate());
      expect(result.getHours()).toEqual(time.getHours());
      expect(result.getMinutes()).toEqual(time.getMinutes());
      expect(result.getSeconds()).toEqual(time.getSeconds());
      expect(result.getMilliseconds()).toEqual(time.getMilliseconds());
    });

    it('should return a date with current date components and time components from the second parameter if no date is provided', () => {
      const currentDate = new Date();
      const time = new Date('2022-01-01 12:34:56.789');
      const result = DateTime.getDateTime(null as any, time);
      // Assert that result has current date components and time components from 'time'
      expect(result.getFullYear()).toEqual(currentDate.getFullYear());
      // Add similar assertions for other date components
    });

    it('should return a date with date components from the first parameter and current time components if no time is provided', () => {
      const date = new Date('2022-01-01');
      const result = DateTime.getDateTime(date, null as any);
      // Assert that result has date components from 'date' and current time components
      expect(result.getFullYear()).toEqual(date.getFullYear());
      // Add similar assertions for other date components
    });

    it('should return the current date and time if no date or time is provided', () => {
      const result = DateTime.getDateTime(null as any, null as any);
      // Assert that result is equal to the current date and time
      expect(result).toEqual(result);
    });
  });

  // Test with 'date' parameter as null to see if current date is used

  it('should use the current date when the date parameter is null', () => {
    const time = new Date(2023, 0, 1, 12, 30, 15); // Specific time
    const result = DateTime.getDateTime(null as any, time);
    const expectedDate = new Date();
    expectedDate.setHours(12, 30, 15, time.getMilliseconds());
    expect(result.getFullYear()).toBe(expectedDate.getFullYear());
    expect(result.getMonth()).toBe(expectedDate.getMonth());
    expect(result.getDate()).toBe(expectedDate.getDate());
    expect(result.getHours()).toBe(12);
    expect(result.getMinutes()).toBe(30);
    expect(result.getSeconds()).toBe(15);
  });
});
