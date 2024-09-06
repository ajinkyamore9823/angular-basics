import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BulkUploadService } from './bulk-upload.service';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { BulkUploadComponent } from './bulk-upload.component';

describe('BulkUploadService', () => {
  let service: BulkUploadService;
  let modalService: jasmine.SpyObj<BsModalService>;

  beforeEach(() => {
    const modalServiceSpy = jasmine.createSpyObj('BsModalService', ['show']);

    TestBed.configureTestingModule({
      providers: [
        BulkUploadService,
        { provide: BsModalService, useValue: modalServiceSpy },
        { provide: BsModalRef, useValue: {} }
      ]
    });

    service = TestBed.inject(BulkUploadService);
    modalService = TestBed.inject(BsModalService) as jasmine.SpyObj<BsModalService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('should emit event for wrong file format', () => {
    spyOn(service, 'openModal');
    service.emitEvent('wrong_file_format');
    expect(service.openModal).toHaveBeenCalledWith({
      title: 'wrong_file_format',
      content: '',
      ignoreBackdropClick: true,
      class: 'modal-sm modal-dialog-centered',
    });
  });

  it('should emit event for bulk upload', () => {
    spyOn(service, 'openModal');
    service.emitEvent('referBulkUpload');
    expect(service.openModal).toHaveBeenCalledWith({
      title: 'bulkUpload',
      content: '',
      ignoreBackdropClick: true,
      class: 'modal-sm modal-dialog-centered',
    });
  });

  it('should emit other events', () => {
    spyOn(service.closeModalEvent, 'next');
    service.emitEvent('other_event');
    expect(service.closeModalEvent.next).toHaveBeenCalledWith('other_event');
  });

  it('should return a promise from buttonPressEvent', fakeAsync(() => {
    const eventPromise = service.buttonPressEvent();
    service.emitEvent('test_event');
    
    let result;
    eventPromise.then(data => result = data);
    tick();

    expect(result).toBe('test_event');
  }));

  it('should unsubscribe on destroy', () => {
    spyOn(service.closeModalEvent, 'unsubscribe');
    service.ngOnDestroy();
    expect(service.closeModalEvent.unsubscribe).toHaveBeenCalled();
  });
});