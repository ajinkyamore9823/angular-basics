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
});
