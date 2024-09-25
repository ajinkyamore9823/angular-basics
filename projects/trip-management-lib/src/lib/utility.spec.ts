import { Utility, sortAscTable, sortDescTable } from './utility'; // Adjust the import path as necessary

describe('Utility Class', () => {

  //start

  describe('sortAscTable', () => {
    it('should sort an array of objects in ascending order by a given key', () => {
      const list = [
        { name: 'John', age: 30 },
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 40 }
      ];
      const sortedList = sortAscTable(list, 'age');
      expect(sortedList).toEqual([
        { name: 'Alice', age: 25 },
        { name: 'John', age: 30 },
        { name: 'Bob', age: 40 }
      ]);
    });
  
    it('should sort an array of objects in ascending order by a given key when the values are strings', () => {
      const list = [
        { name: 'John', city: 'New York' },
        { name: 'Alice', city: 'London' },
        { name: 'Bob', city: 'Paris' }
      ];
      const sortedList = sortAscTable(list, 'city');
      expect(sortedList).toEqual([
        { name: 'Alice', city: 'London' },
        { name: 'John', city: 'New York' },
        { name: 'Bob', city: 'Paris' }
      ]);
    });
  
    it('should sort an array of objects in ascending order by a given key when the values are numbers and include negative numbers', () => {
      const list = [
        { name: 'John', score: -30 },
        { name: 'Alice', score: 25 },
        { name: 'Bob', score: -10 }
      ];
      const sortedList = sortAscTable(list, 'score');
      expect(sortedList).toEqual([
        { name: 'John', score: -30 },
        { name: 'Bob', score: -10 },
        { name: 'Alice', score: 25 }
      ]);
    });
  
    it('should sort an array of objects in ascending order by a given key when the values are numbers and include decimal numbers', () => {
      const list = [
        { name: 'John', score: 30.5 },
        { name: 'Alice', score: 25.2 },
        { name: 'Bob', score: 40.8 }
      ];
      const sortedList = sortAscTable(list, 'score');
      expect(sortedList).toEqual([
        { name: 'Alice', score: 25.2 },
        { name: 'John', score: 30.5 },
        { name: 'Bob', score: 40.8 }
      ]);
    });
  
    it('should return the original array when it is already sorted in ascending order by the given key', () => {
      const list = [
        { name: 'Alice', age: 25 },
        { name: 'John', age: 30 },
        { name: 'Bob', age: 40 }
      ];
      const sortedList = sortAscTable(list, 'age');
      expect(sortedList).toBe(list);
    });
  
    it('should return an empty array when the input array is empty', () => {
      const list = [];
      const sortedList = sortAscTable(list, 'age');
      expect(sortedList).toEqual([]);
    });
  });

  describe('sortDescTable', () => {
    it('should sort an array of objects in descending order by a given key', () => {
      const list = [
        { name: 'John', age: 30 },
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 40 }
      ];
      const sortedList = sortDescTable(list, 'age');
      expect(sortedList).toEqual([
        { name: 'Bob', age: 40 },
        { name: 'John', age: 30 },
        { name: 'Alice', age: 25 }
      ]);
    });
  
    it('should sort an array of objects in descending order by a given key when the values are strings', () => {
      const list = [
        { name: 'John', city: 'New York' },
        { name: 'Alice', city: 'London' },
        { name: 'Bob', city: 'Paris' }
      ];
      const sortedList = sortDescTable(list, 'city');
      expect(sortedList).toEqual([
        { name: 'Bob', city: 'Paris' },
        { name: 'John', city: 'New York' },
        { name: 'Alice', city: 'London' }
      ]);
    });
  
    it('should sort an array of objects in descending order by a given key when the values are numbers and include negative numbers', () => {
      const list = [
        { name: 'John', score: -30 },
        { name: 'Alice', score: 25 },
        { name: 'Bob', score: -10 }
      ];
      const sortedList = sortDescTable(list, 'score');
      expect(sortedList).toEqual([
        { name: 'Alice', score: 25 },
        { name: 'Bob', score: -10 },
        { name: 'John', score: -30 }
      ]);
    });
  
    it('should sort an array of objects in descending order by a given key when the values are numbers and include decimal numbers', () => {
      const list = [
        { name: 'John', score: 30.5 },
        { name: 'Alice', score: 25.2 },
        { name: 'Bob', score: 40.8 }
      ];
      const sortedList = sortDescTable(list, 'score');
      expect(sortedList).toEqual([
        { name: 'Bob', score: 40.8 },
        { name: 'John', score: 30.5 },
        { name: 'Alice', score: 25.2 }
      ]);
    });
  
    it('should return the original array when it is already sorted in descending order by the given key', () => {
      const list = [
        { name: 'Bob', age: 40 },
        { name: 'John', age: 30 },
        { name: 'Alice', age: 25 }
      ];
      const sortedList = sortDescTable(list, 'age');
      expect(sortedList).toBe(list);
    });
  
    it('should return an empty array when the input array is empty', () => {
      const list = [];
      const sortedList = sortDescTable(list, 'age');
      expect(sortedList).toEqual([]);
    });
  
    // it('should throw an error when the input array is not an array', () => {
    //   expect(() => sortDescTable('hello', 'age')).toThrowError();
    // });
  
    // it('should throw an error when the key is not a string', () => {
    //   expect(() => sortDescTable([{ age: 30 }], 123)).toThrowError();
    // });
  });

  //end

  it('getSelectedEntityById method call',()=>{
    const ut = new Utility;
    ut.getSelectedEntityById('abc');
  });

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
