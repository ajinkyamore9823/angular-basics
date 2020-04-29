import { AddZeroForSingalDigitPipe } from './add-zero-for-singal-digit.pipe';

describe('AddZeroForSingalDigitPipe', () => {
  it('create an instance', () => {
    const pipe = new AddZeroForSingalDigitPipe();
    expect(pipe).toBeTruthy();
  });

  it('should transform', () => {
    const pipe = new AddZeroForSingalDigitPipe();
    expect(pipe.transform(1)).toEqual('01');
    expect(pipe.transform(11)).toEqual(11);
  });
});
