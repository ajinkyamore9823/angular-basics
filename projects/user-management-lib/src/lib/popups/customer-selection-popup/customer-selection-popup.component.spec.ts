import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { CustomerSelectionPopupComponent } from './customer-selection-popup.component';

describe('CustomerSelectionPopupComponent', () => {
  let component: CustomerSelectionPopupComponent;
  let fixture: ComponentFixture<CustomerSelectionPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: selectedCustomers => ({}) });
    const userResourceServiceStub = () => ({
      getCustomersUsingGET: () => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerSelectionPopupComponent],
      providers: [
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerSelectionPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`selectedCustomers has default value`, () => {
    expect(component.selectedCustomers).toEqual([]);
  });

  it(`selectionList has default value`, () => {
    expect(component.selectionList).toEqual([]);
  });

  it(`backupCustomers has default value`, () => {
    expect(component.backupCustomers).toEqual([]);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(userResourceServiceStub, 'getCustomersUsingGET').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(userResourceServiceStub.getCustomersUsingGET).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('onDone', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onDone();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  // describe('onClose', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onClose();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });
});
