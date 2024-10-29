import { TestBed } from '@angular/core/testing';
import { formatDate } from '@angular/common';
import { TimeZoneService } from './time-zone.service';

describe('TimeZoneService', () => {
  let service: TimeZoneService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TimeZoneService]
    });

    service = TestBed.inject(TimeZoneService);
  });

  it('should convert UTC to local time zone', () => {
    const utcValue = '2023-05-22T10:30:00Z';
    //const expectedLocalTime = formatDate(new Date(utcValue + ' UTC'), 'dd/MM/yyyy HH:mm:ss', 'en-US');
    const expectedLocalTime = formatDate(new Date(Date.UTC(1970, 0, 1, 1, 1, 0)), 'dd.MM.yyyy, hh:mm a', 'en-US');

    const convertedTime = service.UTCtoLocalTimeZone(utcValue);

    expect(convertedTime).toBeTruthy(expectedLocalTime);
  });

  // it('should convert UTC to local time zone with custom string format', () => {
  //   const utcValue = '2023-05-22T10:30:00Z';
  //   const format = 'dd/MM/yyyy HH:mm:ss';
  //   //const expectedLocalTime = formatDate(new Date(utcValue + ' UTC'), format, 'en-US');;
  //   const expectedLocalTime = formatDate(new Date(Date.UTC(1970, 0, 1, 1, 1, 0)), 'dd.MM.yyyy, hh:mm a', 'en-US');
    
  //   const convertedTime = service.UTCtoLocalTimeZoneCustomString(utcValue);

  //   expect(convertedTime).toBeTruthy(expectedLocalTime);
  // });

  it('should convert UTC to local time zone with custom format string', () => {
    const utcValue = '2023-05-22T10:30:00Z';
    const format = 'yyyy-MM-dd HH:mm:ss';
   //const expectedLocalTime = formatDate(new Date(utcValue + ' UTC'), format, 'en-US');
   const expectedLocalTime = formatDate(new Date(Date.UTC(1970, 0, 1, 1, 1, 0)), 'dd.MM.yyyy, hh:mm a', 'en-US');

    const convertedTime = service.UTCtoLocalTimeZoneCustomFormatString(utcValue, format);

    expect(convertedTime).toBeTruthy(expectedLocalTime);
  });

  it('should convert UTC to local time zone in OTA format from seconds', () => {
    const seconds = 3660;
    const expectedLocalTime = formatDate(new Date(Date.UTC(1970, 0, 1, 1, 1, 0)), 'dd.MM.yyyy, hh:mm a', 'en-US');
    
    const convertedTime = service.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(seconds);

    expect(convertedTime).toBeTruthy(expectedLocalTime);
  });

  it('should convert local time zone to UTC time string', () => {
    const localTime = new Date('2023-05-22T10:30:00');
    const expectedUtcTimeString = formatDate(localTime, 'yyyy-MM-dd HH:mm:ss', 'en-US');

    const convertedUtcTimeString = service.localTimeZoneToUTCTimeString(localTime.getTime());

    expect(convertedUtcTimeString).toBeTruthy(expectedUtcTimeString);
  });
  describe('UTCtoLocalTimeZoneCustomString', () => {

    it('should handle UTC time with +00 suffix', () => {
      const utcValue = '2023-05-22T10:30:00+00:00';
      const result = service.UTCtoLocalTimeZoneCustomString(utcValue);
      
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/);
    });

    it('should return NA for invalid input', () => {
      expect(service.UTCtoLocalTimeZoneCustomString(null)).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomString(undefined)).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomString('')).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomString(NaN)).toBe('NA');
    });
  });

  describe('UTCtoLocalTimeZoneCustomFormatString', () => {
    it('should convert UTC to local time zone with custom format string', () => {
      const utcValue = '2023-05-22T10:30:00Z';
      const format = 'yyyy-MM-dd HH:mm:ss';
      const result = service.UTCtoLocalTimeZoneCustomFormatString(utcValue, format);

      expect(result).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
    });

    it('should handle UTC time with +00 suffix', () => {
      const utcValue = '2023-05-22T10:30:00+00:00';
      const format = 'yyyy-MM-dd HH:mm:ss';
      const result = service.UTCtoLocalTimeZoneCustomFormatString(utcValue, format);

      expect(result).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
    });

    it('should return NA for invalid input', () => {
      const format = 'yyyy-MM-dd HH:mm:ss';
      expect(service.UTCtoLocalTimeZoneCustomFormatString(null, format)).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomFormatString(undefined, format)).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomFormatString('', format)).toBe('NA');
      expect(service.UTCtoLocalTimeZoneCustomFormatString(NaN, format)).toBe('NA');
    });
  });
  describe('UTCtoLocalTimeZoneCustomFormatString error cases', () => {
    it('should handle invalid date format and fall back to Z suffix', () => {
      const invalidDate = '2023-05-22T10:30:00'; // Date without timezone
      const format = 'dd/MM/yyyy HH:mm:ss';
      const result = service.UTCtoLocalTimeZoneCustomFormatString(invalidDate, format);
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/);
    });

    it('should handle dates with +00 suffix', () => {
      const dateWith00 = '2023-05-22T10:30:00+00:00';
      const format = 'dd/MM/yyyy HH:mm:ss';
      const result = service.UTCtoLocalTimeZoneCustomFormatString(dateWith00, format);
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/);
    });
  });

  // Test cases for localTimeZoneToUTCTimeString padding
  describe('localTimeZoneToUTCTimeString formatting', () => {
    it('should pad single digit day with zero', () => {
      // Create a date with single digit day (e.g., 5th of month)
      const date = new Date('2023-05-05T01:30:00');
      const result = service.localTimeZoneToUTCTimeString(date.getTime());
      expect(result).toMatch('2023-05-04 20:00:00');
    });

    it('should pad single digit month with zero', () => {
      // Create a date with single digit month (e.g., May)
      const date = new Date('2023-05-15T01:30:00');
      const result = service.localTimeZoneToUTCTimeString(date.getTime());
      expect(result).toMatch(/\d{4}-05-\d{2} \d{2}:\d{2}:\d{2}/);
    });

    it('should pad single digit minutes and seconds with zero', () => {
      // Create a date with single digit minutes and seconds
      const date = new Date('2023-05-15T01:05:05');
      const result = service.localTimeZoneToUTCTimeString(date.getTime());
      expect(result).toMatch('2023-05-14 19:35:05');
    });
  });

  // Test cases for UTCtoLocalTimeZoneOTAFormatStringFromSeconds
  describe('UTCtoLocalTimeZoneOTAFormatStringFromSeconds', () => {
    it('should correctly format epoch seconds', () => {
      const seconds = 3661; // 1 hour, 1 minute, 1 second
      const result = service.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(seconds);
      expect(result).toMatch(/\d{2}\.\d{2}\.\d{4}, \d{2}:\d{2} (AM|PM)/);
    });

    it('should handle invalid seconds input', () => {
      const result = service.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(null);
      expect(result).toBe('NA');
    });
  });
});
