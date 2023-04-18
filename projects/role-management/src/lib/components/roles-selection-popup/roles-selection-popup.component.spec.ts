import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { RolesSelectionPopupComponent } from './roles-selection-popup.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('RolesSelectionPopupComponent', () => {
  let component: RolesSelectionPopupComponent;
  let fixture: ComponentFixture<RolesSelectionPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule , RouterTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RolesSelectionPopupComponent],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(RolesSelectionPopupComponent);
    component = fixture.componentInstance;
  });
  

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`selectedRoles has default value`, () => {
    expect(component.selectedRoles).toEqual([]);
  });

  // describe('onCancleClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onCancleClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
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
