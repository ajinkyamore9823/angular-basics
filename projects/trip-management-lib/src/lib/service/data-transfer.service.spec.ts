import { TestBed } from '@angular/core/testing';
import { DataTransferService } from './data-transfer.service'; // Adjust the path as necessary
import { first } from 'rxjs/operators';

describe('DataTransferService', () => {
  let service: DataTransferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataTransferService);
  });

  it('should emit true when setSubmitClick is called', (done) => {
    service.onSubmitClick.pipe(first()).subscribe(value => {
      expect(value).toBe(true); // Check for true instead of using toBeTrue
      done(); // Notify that the async test is complete
    });

    service.setSubmitClick(); // Trigger the emission
  });

  it('should emit true when setResetClick is called', (done) => {
    service.onResetClick.pipe(first()).subscribe(value => {
      expect(value).toBe(true); // Check for true instead of using toBeTrue
      done(); // Notify that the async test is complete
    });

    service.setResetClick(); // Trigger the emission
  });
});
