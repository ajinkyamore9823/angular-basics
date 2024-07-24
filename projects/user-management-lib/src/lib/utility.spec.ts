import { Utility } from './utility'; // Adjust this import to your utility class's path
describe('Utility', () => {
   describe('getProfileLetters', () => {
       it('should return the first letters of first and last names in uppercase', () => {
           expect(Utility.getProfileLetters('John', 'Doe')).toBe('JD');
           expect(Utility.getProfileLetters('john', 'doe')).toBe('JD');
           expect(Utility.getProfileLetters('J', 'D')).toBe('JD');
       });
       /*it('should handle empty strings', () => {
           expect(Utility.getProfileLetters('', '')).toBe('');
           expect(Utility.getProfileLetters('John', '')).toBe('J');
           expect(Utility.getProfileLetters('', 'Doe')).toBe('D');
       }); */
       /*it('should handle undefined or null inputs', () => {
           expect(Utility.getProfileLetters()).toBe('');
           expect(Utility.getProfileLetters(undefined, 'Doe')).toBe('D');
           expect(Utility.getProfileLetters('John', undefined)).toBe('J');
       }); */
   });
   describe('getCustomerProfileLetters', () => {
       it('should return the first letters of the first and last name in uppercase', () => {
           expect(Utility.getCustomerProfileLetters('John Doe')).toBe('JD');
           expect(Utility.getCustomerProfileLetters('john doe')).toBe('JD');
       });
       it('should handle single name inputs', () => {
           expect(Utility.getCustomerProfileLetters('John')).toBe('JJ');
           expect(Utility.getCustomerProfileLetters('john')).toBe('JJ');
       });
       /*it('should handle empty string or undefined inputs', () => {
           expect(Utility.getCustomerProfileLetters()).toBe('');
           expect(Utility.getCustomerProfileLetters('')).toBe('');
       }); */
   });
   describe('getWindowQueryParams', () => {
       let originalLocation: string;
       beforeEach(() => {
           originalLocation = window.location.href;
       });
       afterEach(() => {
           window.history.pushState({}, '', originalLocation);
       });
       it('should return an object with query params', () => {
           window.history.pushState({}, '', '?key1=value1&key2=value2');
           const params = Utility.getWindowQueryParams();
           expect(params).toEqual({ key1: 'value1', key2: 'value2' });
       });
       it('should return an empty object if there are no query params', () => {
           window.history.pushState({}, '', '');
           const params = Utility.getWindowQueryParams();
           expect(params).toEqual({});
       });
   });
   describe('getSelectedEntityById', () => {
       it('should return the value of the query parameter', () => {
           spyOn(Utility, 'getWindowQueryParams').and.returnValue({ key1: 'value1' });
           const result = new Utility().getSelectedEntityById('key1');
           expect(result).toBe('value1');
       });
       it('should return undefined if the query parameter does not exist', () => {
           spyOn(Utility, 'getWindowQueryParams').and.returnValue({});
           const result = new Utility().getSelectedEntityById('key1');
           expect(result).toBeUndefined();
       });
   });
   describe('getVal', () => {
       let form: any;
       let missedFields: string[];
       beforeEach(() => {
           form = {
               get: (key: string) => ({
                   value: ''
               })
           };
           missedFields = [];
       });
       it('should return the value of the form control and add key to missedFields if value is empty', () => {
           const key = 'testKey';
           form.get = jasmine.createSpy('get').and.returnValue({ value: '' });
           const result = Utility.getVal(key, form, missedFields);
           expect(result).toBe('');
           expect(missedFields).toContain(key);
       });
       it('should return the value of the form control and not add key to missedFields if value is not empty', () => {
           const key = 'testKey';
           form.get = jasmine.createSpy('get').and.returnValue({ value: 'testValue' });
           const result = Utility.getVal(key, form, missedFields);
           expect(result).toBe('testValue');
           expect(missedFields).not.toContain(key);
       });
   });
});
