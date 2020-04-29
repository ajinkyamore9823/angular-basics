import { DateTimePipe } from './date-time.pipe';

describe('DateTimePipe', () => {
  it('create an instance', () => {
    const pipe = new DateTimePipe();
    expect(pipe).toBeTruthy();
  });

  it('should transform', () => {
    const pipe = new DateTimePipe();
    expect((pipe.transform(1234) === '1st Jan 1970 12:00 AM') || (pipe.transform(1234) === '1st Jan 1970 5:30 AM'));
    expect((pipe.transform(74545283234375) === '31st Mar 4332 3:07 PM') || (pipe.transform(74545283234375) === '31st Mar 4332 8:37 PM'));
    expect((pipe.transform(89500000) === '2nd Jan 1970 12:51 AM') || (pipe.transform(74545283234375) === '2nd Jan 1970 6:21 AM'));
    expect((pipe.transform(55283234375) === '2nd Oct 1971 8:27 PM') || (pipe.transform(1234) === '3rd Oct 1971 1:57 AM'));
    expect((pipe.transform(1578289574375) === '6th Jan 2020 5:46 AM') || (pipe.transform(1234) === '6th Jan 20d20 11:16 AM'));
  });
});
