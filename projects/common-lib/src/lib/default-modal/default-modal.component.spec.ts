import { SharedMaterialLibModule } from 'shared-material-lib';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultModalComponent } from './default-modal.component';
import { BsModalRef, ModalModule, BsDropdownModule } from 'ngx-bootstrap';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { DefaultModalService } from './default-modal.service';
import { FilterPipe } from '../pipes/filter.pipe';
import { ErrorHandlingService } from '../services/error-handling.service';
import { RouterTestingModule } from '@angular/router/testing';
import { FleetvehicleService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Type } from '../models/config-parameters.model';
import { of, throwError } from 'rxjs';

describe('DefaultModalComponent', () => {
  let component: DefaultModalComponent;
  let fixture: ComponentFixture<DefaultModalComponent>;
  let service: DefaultModalService;
  let bsModalRef: BsModalRef;
  let errorHandlingService: ErrorHandlingService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ModalModule.forRoot(), FormsModule, BrowserModule, BsDropdownModule, SharedMaterialLibModule, RouterTestingModule
              , HttpClientTestingModule],
      declarations: [ DefaultModalComponent, FilterPipe ],
      providers: [BsModalRef, ErrorHandlingService, FleetvehicleService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DefaultModalComponent);
    component = fixture.componentInstance;
    service = TestBed.get(DefaultModalService);
    bsModalRef = fixture.debugElement.injector.get(BsModalRef);
    errorHandlingService = TestBed.get(ErrorHandlingService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should define closeModal method', () => {
    expect(component.closeModal).toBeDefined();
  });
  it('should define onButtonClick method', () => {
    expect(component.onButtonClick).toBeDefined();
  });
  it('On button click onButtonClick function should be called in default-modal', async (() => {

    const onButtonClickMethod = spyOn(component, 'onButtonClick');

    component.type = 'alert';
    fixture.detectChanges();
    fixture.debugElement.query(By.css('#okButton')).triggerEventHandler('click', null);
    fixture.detectChanges();
    expect(onButtonClickMethod).toHaveBeenCalledWith('Ok Pressed');


  }));
  it('should call closeModal function on onButtonFunction call', () => {
    const closeModalMethod = spyOn(component, 'closeModal');
    const emitEventSpy = spyOn(service, 'emitEvent');

    component.objectOfView = service;
    component.onButtonClick('Test');
    expect(closeModalMethod).toHaveBeenCalled();
    expect(emitEventSpy).toHaveBeenCalledWith('Test');

  });

  it('should call hide function of modal service on closeModal methood call', () => {
    const bsModalRefHide = spyOn(bsModalRef, 'hide');
    component.closeModal();
    expect(bsModalRefHide).toHaveBeenCalled();
  });

  it('should getVehicleList', async (() => {
    component.selectedValue = {vehicleId: ''};
    component.type = Type.AssignVehicleToDevice;
    component.listContent = [];
    spyOn(component, 'getVehicleListforPage').and.returnValue(of([]));
    fixture.detectChanges();
    expect(component.isLoading).toBeFalsy();
  }));


  it('should getVehicleList Error Case', () => {
    component.selectedValue = {vehicleId: ''};
    component.type = Type.AssignVehicleToDevice;
    component.listContent = [];
    spyOn(component, 'getVehicleListforPage').and.returnValue(throwError([]));
    fixture.detectChanges();
    expect(component.isLoading).toBeFalsy();
  });
});
