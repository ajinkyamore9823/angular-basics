import { AgGridUtils } from './ag-grid-utils';

describe('AgGridUtils', () => {
  describe('customComparatorSymbols', () => {
    it('should compare strings with special characters correctly', () => {
      const result = AgGridUtils.customComparatorSymbols('a!', 'a@');
      expect(result).toBeLessThan(0);
      const result2 = AgGridUtils.customComparatorSymbols('a@', 'a!');
      expect(result2).toBeGreaterThan(0);
      const result3 = AgGridUtils.customComparatorSymbols('a!', 'a!');
      expect(result3).toBe(0);
    });
    it('should handle strings with no special characters correctly', () => {
      const result = AgGridUtils.customComparatorSymbols('abc', 'abd');
      expect(result).toBeLessThan(0);
      const result2 = AgGridUtils.customComparatorSymbols('abd', 'abc');
      expect(result2).toBeGreaterThan(0);
      const result3 = AgGridUtils.customComparatorSymbols('abc', 'abc');
      expect(result3).toBe(0);
    });
  });
  describe('customComparator', () => {
    it('should compare strings case insensitively', () => {
      const result = AgGridUtils.customComparator('abc', 'ABC');
      expect(result).toBe(0);
      const result2 = AgGridUtils.customComparator('abc', 'abd');
      expect(result2).toBeLessThan(0);
      const result3 = AgGridUtils.customComparator('abd', 'abc');
      expect(result3).toBeGreaterThan(0);
    });
  });
  describe('numberComparator', () => {
    it('should compare numeric strings correctly', () => {
      const result = AgGridUtils.numberComparator('10', '2');
      expect(result).toBeGreaterThan(0);
      const result2 = AgGridUtils.numberComparator('2', '10');
      expect(result2).toBeLessThan(0);
      const result3 = AgGridUtils.numberComparator('10', '10');
      expect(result3).toBe(0);
    });
    it('should treat empty strings as null values', () => {
      const result = AgGridUtils.numberComparator('', '10');
      expect(result).toBeLessThan(0);
      const result2 = AgGridUtils.numberComparator('10', '');
      expect(result2).toBeGreaterThan(0);
      const result3 = AgGridUtils.numberComparator('', '');
      expect(result3).toBe(0);
    });
  });
  describe('dateComparator', () => {
    it('should return 0 for equal valid dates', () => {
      const nodeA = { data: { modifiedDateTimestamp: 1672531200000 } }; // 2023-01-01
      const nodeB = { data: { modifiedDateTimestamp: 1672531200000 } }; // 2023-01-01
      const result = AgGridUtils.dateComparator('2023-01-01', '2023-01-01', nodeA, nodeB);
      expect(result).toBe(0);
    });

    it('should return negative when valueB is earlier than valueA', () => {
      const nodeA = { data: { modifiedDateTimestamp: 1672617600000 } }; // 2023-01-02
      const nodeB = { data: { modifiedDateTimestamp: 1672531200000 } }; // 2023-01-01
      const result = AgGridUtils.dateComparator('2023-01-02', '2023-01-01', nodeA, nodeB);
      expect(result).toBeLessThan(0);
    });

  
    it('should return 0 if both dates are invalid', () => {
      const nodeA = { data: { modifiedDateTimestamp: undefined } };
      const nodeB = { data: { modifiedDateTimestamp: undefined } };
      const result = AgGridUtils.dateComparator('invalid', 'notadate', nodeA, nodeB);
      expect(result).toBe(0);
    });

    it('should return 0 if either timestamp is not a number', () => {
      const nodeA = { data: { modifiedDateTimestamp: undefined } };
      const nodeB = { data: { modifiedDateTimestamp: 1672531200000 } };
      const result = AgGridUtils.dateComparator('invalid', '2023-01-01', nodeA, nodeB);
      expect(result).toBe(0);
    });

    it('should return 0 if either timestamp is not a number (reverse)', () => {
      const nodeA = { data: { modifiedDateTimestamp: 1672531200000 } };
      const nodeB = { data: { modifiedDateTimestamp: undefined } };
      const result = AgGridUtils.dateComparator('2023-01-01', 'invalid', nodeA, nodeB);
      expect(result).toBe(0);
    });
  });
});
