import { TestBed, async } from '@angular/core/testing';

import { DefaultModalService } from './default-modal.service';
import { BsModalRef, ModalModule, BsModalService } from 'ngx-bootstrap';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Type, IConfigParameters } from '../models/config-parameters.model';

describe('DefaultModalService', () => {
  let service: DefaultModalService;
  let bsModalService: BsModalService;

  beforeEach(() => TestBed.configureTestingModule({
      imports: [ModalModule.forRoot(), FormsModule, BrowserModule],
      providers: [BsModalRef]
  }));

  beforeEach(() => {
    service = TestBed.get(DefaultModalService);
    bsModalService = TestBed.get(BsModalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should define closeModal method', () => {
    expect(service.openModal).toBeDefined();
  });
  it('should define onButtonClick method', () => {
    expect(service.emitEvent).toBeDefined();
  });
  it('should define onButtonClick method', () => {
    expect(service.buttonPressEvent).toBeDefined();
  });

  it('should emit data from closeModalEvent observable on calling emitEvent method', () => {
    service.closeModalEvent.subscribe((event) => {
      expect(event).toEqual('button pressed');
    });
    service.emitEvent('button pressed');
  });

  it('should return a promise with data on calling buttonPressEvent method', async () => {
    service.buttonPressEvent().then((data) => {
      expect(data).toBe('TestCase1');
    });
    service.closeModalEvent.next('TestCase1');
  });
  it('should unsubscribe to observable on ngOnDestroy method', () => {
    service.buttonPressEvent().then((data) => {
      expect(data).toBe('TestCase1');
    });
    const spyOnUnsubscribe = spyOn(service.closeModalEventSubscription, 'unsubscribe');
    service.ngOnDestroy();
    expect(spyOnUnsubscribe).toHaveBeenCalled();
  });

  it('should initiate show method on calling openModal', async(() => {

    const showModalServiceSpy = spyOn(bsModalService, 'show').and.returnValue(
      {

        content: {channelId: 123},
        hide: null,
        setClass: null
      }
    ) ;
    const testConfig: IConfigParameters = {title: 'Test Title', content: 'Test Content', type: Type.Alert};
    service.openModal(testConfig);

    expect(showModalServiceSpy).toHaveBeenCalled();


  }));

});
