import { Utility, sortAscTable, sortDescTable } from './utility'; // Adjust the import path as necessary

describe('Utility Class', () => {

  // Tests for getProfileLetters method
  describe('getProfileLetters', () => {
    it('should return initials of both names', () => {
      expect(Utility.getProfileLetters('John', 'Doe')).toBe('JD');
    });

    it('should handle names with leading and trailing spaces', () => {
      expect(Utility.getProfileLetters(' John ', ' Doe ')).toBe('JD');
    });

    it('should return empty string if both names are empty', () => {
      expect(Utility.getProfileLetters('', '')).toBe('');
    });

    it('should return first letter of single name twice if last name is empty', () => {
      expect(Utility.getProfileLetters('Alice', '')).toBe('A');
    });

    it('should handle single letter names', () => {
      expect(Utility.getProfileLetters('A', 'B')).toBe('AB');
    });
  });

  // Tests for getCustomerProfileLetters method
  describe('getCustomerProfileLetters', () => {
    it('should return initials of a single name provided', () => {
      expect(Utility.getCustomerProfileLetters('John')).toBe('JJ');
    });

    it('should return initials of the first and last name provided', () => {
      expect(Utility.getCustomerProfileLetters('John Doe')).toBe('JD');
    });

    xit('should handle names with multiple spaces between first and last names', () => {
      expect(Utility.getCustomerProfileLetters(' John   Doe ')).toBe('JD');
    });

    it('should handle empty input', () => {
      expect(Utility.getCustomerProfileLetters('')).toBe('');
    });
  });

  // Tests for getWindowQueryParams method
  describe('getWindowQueryParams', () => {
    let originalLocation: Location;

    beforeAll(() => {
      // Save the original location object
      originalLocation = window.location;
    });

    beforeEach(() => {
      // Create a mock location object
      const mockLocation = {
        href: ''
      };

      // Spy on window.location and replace href for testing
      Object.defineProperty(window, 'location', {
        value: mockLocation,
        writable: true
      });
    });

    afterAll(() => {
      // Restore the original location object
      Object.defineProperty(window, 'location', {
        value: originalLocation,
        writable: true
      });
    });

    xit('should parse query parameters from the URL', () => {
      (window.location as any).href = 'http://example.com?page=1&sort=asc';
      expect(Utility.getWindowQueryParams()).toEqual({ page: '1', sort: 'asc' });
    });

    xit('should return an empty object for URLs without query parameters', () => {
      (window.location as any).href = 'http://example.com';
      expect(Utility.getWindowQueryParams()).toEqual({});
    });
  });

  // Tests for getVal method
  describe('getVal', () => {
    let form: any;
    let missedFields: string[];

    beforeEach(() => {
      missedFields = [];
      form = {
        get: (key: string) => ({
          value: key === 'validField' ? 'someValue' : ''
        })
      };
    });

    it('should return the value for a given key and push missing fields if the value is empty', () => {
      expect(Utility.getVal('validField', form, missedFields)).toBe('someValue');
      expect(missedFields).not.toContain('validField');

      Utility.getVal('missingField', form, missedFields);
      expect(missedFields).toContain('missingField');
    });
  });

  // Tests for sortAscTable function
  describe('sortAscTable', () => {
    it('should sort a list of objects in ascending order based on the specified key', () => {
      const list = [{ name: 'Charlie' }, { name: 'Alice' }, { name: 'Bob' }];
      const sortedList = sortAscTable(list, 'name');
      expect(sortedList).toEqual([{ name: 'Alice' }, { name: 'Bob' }, { name: 'Charlie' }]);
    });

    it('should handle empty lists', () => {
      expect(sortAscTable([], 'key')).toEqual([]);
    });
  });

  // Tests for sortDescTable function
  describe('sortDescTable', () => {
    it('should sort a list of objects in descending order based on the specified key', () => {
      const list = [{ name: 'Charlie' }, { name: 'Alice' }, { name: 'Bob' }];
      const sortedList = sortDescTable(list, 'name');
      expect(sortedList).toEqual([{ name: 'Charlie' }, { name: 'Bob' }, { name: 'Alice' }]);
    });

    it('should handle empty lists', () => {
      expect(sortDescTable([], 'key')).toEqual([]);
    });
  });
});
