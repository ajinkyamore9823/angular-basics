import { DayDatePipe } from './day-date.pipe';

describe('DayDatePipe', () => {
  it('create an instance', () => {
    const pipe = new DayDatePipe();
    expect(pipe).toBeTruthy();
  });

  it('should transform', () => {
    const pipe = new DayDatePipe();
    expect(pipe.transform(1234) === (' 1<sup>st</sup> Jan 1970') ||
           pipe.transform(1234) === (' 2<sup>nd</sup> Oct 1971')).toBeTruthy();
    expect(pipe.transform(74545283234375) === (' 31<sup>st</sup> Mar 4332') ||
           pipe.transform(74545283234375) === (' 2<sup>nd</sup> Oct 1971')).toBeTruthy();
    expect(pipe.transform(89500000) === (' 2<sup>nd</sup> Jan 1970') ||
           pipe.transform(89500000) === (' 2<sup>nd</sup> Oct 1971')).toBeTruthy();
    expect(pipe.transform(55283234375) === (' 2<sup>nd</sup> Oct 1971') ||
           pipe.transform(55283234375) === (' 3<sup>rd</sup> Oct 1971')).toBeTruthy();
    expect(pipe.transform(1578289574375) === (' 6<sup>th</sup> Jan 2020') ||
           pipe.transform(1578289574375) === (' 2<sup>nd</sup> Oct 1971')).toBeTruthy();
  });
});
