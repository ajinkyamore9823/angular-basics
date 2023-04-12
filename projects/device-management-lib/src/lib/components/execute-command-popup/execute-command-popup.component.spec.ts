import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ExecuteCommandPopupComponent } from './execute-command-popup.component';

describe('ExecuteCommandPopupComponent', () => {
  let component: ExecuteCommandPopupComponent;
  let fixture: ComponentFixture<ExecuteCommandPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ExecuteCommandPopupComponent],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },{ provide: MatDialogRef, useFactory: matDialogRefStub }]
    });
    fixture = TestBed.createComponent(ExecuteCommandPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`commandOptions has default value`, () => {
    expect(component.commandOptions).toEqual([]);
  });

  it(`command has default value`, () => {
    expect(component.command).toEqual(false);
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

  // describe('onExecuteClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onExecuteClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });
});
