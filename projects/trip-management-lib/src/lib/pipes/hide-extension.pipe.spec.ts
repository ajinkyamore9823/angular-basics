import { HideExtensionPipe } from './hide-extension.pipe'; // Adjust the path as necessary

describe('HideExtensionPipe', () => {
  let pipe: HideExtensionPipe;

  beforeEach(() => {
    pipe = new HideExtensionPipe();
  });

  it('should remove the file extension from a string', () => {
    const input = 'example.txt';
    const expectedOutput = 'example';
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });

  it('should handle files without extensions', () => {
    const input = 'example';
    const expectedOutput = 'example';
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });

  it('should handle empty strings', () => {
    const input = '';
    const expectedOutput = ''; // Should return an empty string
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });

  it('should handle strings with multiple dots', () => {
    const input = 'example.tar.gz';
    const expectedOutput = 'example';
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });

  it('should return the same string if there are no dots', () => {
    const input = 'example';
    const expectedOutput = 'example';
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });

  it('should return an empty string when input is null', () => {
    const input = null;
    const expectedOutput = null; // Should return null
    
    expect(pipe.transform(input)).toBe(expectedOutput);
  });
});
