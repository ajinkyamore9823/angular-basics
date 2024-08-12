import { TruncatePipe } from './truncate.pipe';

describe('TruncatePipe', () => {
  it('create an instance', () => {
    const pipe = new TruncatePipe();
    expect(pipe).toBeTruthy();
  });
});

describe('TruncatePipe', () => {
  let pipe: TruncatePipe;

  beforeEach(() => {
    pipe = new TruncatePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should truncate the string with a custom limit', () => {
    const result = pipe.transform('This is a long string that needs to be truncated', '10');
    expect(result).toBe('This is a ...');
  });

  it('should truncate the string with a custom limit and custom trail', () => {
    const result = pipe.transform('This is a long string that needs to be truncated', '10', '---');
    expect(result).toBe('This is a ---');
  });

  it('should not truncate if the string length is less than the limit', () => {
    const result = pipe.transform('Short string');
    expect(result).toBe('Short string');
  });

  it('should handle empty string gracefully', () => {
    const result = pipe.transform('');
    expect(result).toBe('');
  });


  it('should handle limit as zero gracefully', () => {
    const result = pipe.transform('This is a long string that needs to be truncated', '0');
    expect(result).toBe('...');
  });
});
