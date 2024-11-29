import { snakeToCamel, snakeToColumn, snakeToHyphen, snakeToVariable, capitalizeFirstLetter } from './stringUtils';

describe('stringUtils', () => {
  describe('snakeToCamel', () => {
    it('should convert snake case to camel case', () => {
      expect(snakeToCamel('snake_case')).toBe('snakeCase');
      expect(snakeToCamel('snake-case')).toBe('snakeCase');
      expect(snakeToCamel('SNAKE_CASE')).toBe('snakeCase');
    });
  });

  describe('snakeToColumn', () => {
    it('should convert snake case to column name', () => {
      expect(snakeToColumn('snake_case')).toBe('snake Case');
      expect(snakeToColumn('snake-case')).toBe('snake Case');
      expect(snakeToColumn('SNAKE_CASE')).toBe('snake Case');
    });
  });

  describe('snakeToHyphen', () => {
    it('should convert snake case to hyphen-separated', () => {
      expect(snakeToHyphen('snake_case')).toBe('snake-Case');
      expect(snakeToHyphen('snake-case')).toBe('snake-Case');
      expect(snakeToHyphen('SNAKE CASE')).toBe('snake-Case');
    });
  });

  describe('snakeToVariable', () => {
    it('should convert snake case to variable name', () => {
      expect(snakeToVariable('snake_case')).toBe('snakeCase');
      expect(snakeToVariable('snake-case')).toBe('snakeCase');
      expect(snakeToVariable('SNAKE CASE')).toBe('snakeCase');
    });
  });

  describe('capitalizeFirstLetter', () => {
    it('should capitalize the first letter of a string', () => {
      expect(capitalizeFirstLetter('hello')).toBe('Hello');
      expect(capitalizeFirstLetter('HELLO')).toBe('HELLO');
      expect(capitalizeFirstLetter('hELLO')).toBe('HELLO');
    });
  });
});