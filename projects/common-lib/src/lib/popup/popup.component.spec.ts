import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from './popup.component';

describe('PopupComponent', () => {
  let component: PopupComponent;
  let fixture: ComponentFixture<PopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [PopupComponent],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },{ provide: MatDialogRef, useFactory: matDialogRefStub }]
    });
    fixture = TestBed.createComponent(PopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showLoading has default value`, () => {
    expect(component.showLoading).toEqual(false);
  });

  it(`showLExecuteCommand has default value`, () => {
    expect(component.showLExecuteCommand).toEqual(false);
  });

  it(`progressPercent has default value`, () => {
    expect(component.progressPercent).toEqual(0);
  });

  it(`infiniteLoading has default value`, () => {
    expect(component.infiniteLoading).toEqual(false);
  });

  it(`showConfirm has default value`, () => {
    expect(component.showConfirm).toEqual(false);
  });

  it(`hardwareComponents has default value`, () => {
    expect(component.hardwareComponents).toEqual([`HC1`, `HC2`, `HC3`]);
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

  // describe('onconfirmClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onconfirmClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });
});
