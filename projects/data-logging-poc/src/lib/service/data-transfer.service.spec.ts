import { TestBed } from '@angular/core/testing';

import { DataTransferService } from './data-transfer.service';

fdescribe('DataTransferService', () => {
  let service: DataTransferService;
  let submitClickSpy: jasmine.Spy;
  let resetClickSpy: jasmine.Spy;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataTransferService);
     submitClickSpy = spyOn(service['submitClick'], 'next');
     resetClickSpy = spyOn(service['resetClick'], 'next');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should call next(true) when setSubmitClick is called', () => {
    service.setSubmitClick();
    expect(submitClickSpy).toHaveBeenCalledWith(true);
  });
  it('should call next(true) when setResetClick is called', () => {
    service.setResetClick();
    expect(resetClickSpy).toHaveBeenCalledWith(true);
  });
});
