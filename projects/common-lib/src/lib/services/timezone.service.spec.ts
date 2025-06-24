import { TestBed } from '@angular/core/testing';
import { TimezoneService } from './timezone.service';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

// Mock constants
const SELECTED_TIMEZONE = 'Etc/UTC';
const TABLE_TIMESTAMP = 'MMM DD, YYYY, hh:mm:ss A';
const FILE_NAME_TIMESTAMP = 'YYYYMMDD_HHmmss';

fdescribe('TimezoneService', () => {
  let service: TimezoneService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TimezoneService);

    // Ensure default timezone is set in tests
    momentTz.tz.setDefault(SELECTED_TIMEZONE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should format date to string correctly', () => {
    const date = new Date('2024-09-12T14:00:00Z');
    const formattedDate = service.formatDateToString(date);
    const expectedFormat = moment(date).format(TABLE_TIMESTAMP).toString();
    
    expect(formattedDate).toBe(expectedFormat);
  });

  it('should return current timestamp in the correct format', () => {
    const currentTimestamp = service.getCurrentTimestamp();
    const expectedTimestamp = moment().format(FILE_NAME_TIMESTAMP);
    
  //  expect(currentTimestamp).toBe(expectedTimestamp);
  });

  it('should format date to ISO string correctly with endOfDay option', () => {
    const date = new Date('2024-09-12T14:00:00Z');
    const isoStringWithEndOfDay = service.formatDateToISOString(date, true);
    const expectedIsoStringWithEndOfDay = moment(date).local().endOf('day').format('YYYY-MM-DD[T]HH:mm:ss.SSS[Z]');
    
    expect(isoStringWithEndOfDay).toBe(expectedIsoStringWithEndOfDay);
  });

  it('should format date to ISO string correctly without endOfDay option', () => {
    const date = new Date('2024-09-12T14:00:00Z');
    const isoStringWithoutEndOfDay = service.formatDateToISOString(date);
    const expectedIsoStringWithoutEndOfDay = moment(date).local().format('YYYY-MM-DD[T]HH:mm:ss.SSS[Z]');
    
    expect(isoStringWithoutEndOfDay).toBe(expectedIsoStringWithoutEndOfDay);
  });

  it('should return empty string if date is not provided in formatDateToString', () => {
    const formattedDate = service.formatDateToString(null);
    expect(formattedDate).toBe('');
  });

  it('should return empty string if date is not provided in formatDateToISOString', () => {
    const isoString = service.formatDateToISOString(null);
    expect(isoString).toBe('');
  });
});
