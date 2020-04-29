import { TimeConversionPipe } from './time-conversion.pipe';

describe('TimeConversionPipe', () => {
  it('create an instance', () => {
    const pipe = new TimeConversionPipe();
    expect(pipe).toBeTruthy();
  });

  it('should transform', () => {
    const pipe = new TimeConversionPipe();
    expect(pipe.transform(12344)).toEqual('0 Days, 0 Hours, 0 Minutes');
    expect(pipe.transform(60000)).toEqual('1 Minutes');
    expect(pipe.transform(3600000)).toEqual('1 Hours ');
    expect(pipe.transform(27000000)).toEqual('7 Hours, 30 Minutes');
    expect(pipe.transform(604800000)).toEqual('7 Days, 0 Hours, 0 Minutes');
    expect(pipe.transform(1578289574375)).toEqual('18267 Days, 5 Hours, 46 Minutes');
  });

  it('should msToTime', () => {
    const pipe = new TimeConversionPipe();
    expect(pipe.msToTime(12344)).toEqual('12.3 secs');
    expect(pipe.msToTime(60000)).toEqual('1 mins');
    expect(pipe.msToTime(3600000)).toEqual('1 hrs');
    expect(pipe.msToTime(27000000)).toEqual('7.5 hrs');
    expect(pipe.msToTime(604800000)).toEqual('7 days');
    expect(pipe.msToTime(1578289574375)).toEqual('18267.2 days');
  });
});
