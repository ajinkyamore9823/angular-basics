import { TestBed } from '@angular/core/testing';
import { DayDateService } from './day-date.service';

describe('DayDateService', () => {
  let service: DayDateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [DayDateService] });
    service = TestBed.get(DayDateService);
  });

  it('can load instance', () => {
    expect(service).toBeTruthy();
  });

  // it('transformDayDate', () => {
  //   spyOn(service, 'transformDayDate').and.callThrough();
  //   service.transformDayDate('');
  //   expect(service.transformDayDate).toHaveBeenCalled();
  // });
});
