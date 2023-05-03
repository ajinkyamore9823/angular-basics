import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { RemoveConfirmPopupComponent } from './remove-confirm-popup.component';

describe('RemoveConfirmPopupComponent', () => {
  let component: RemoveConfirmPopupComponent;
  let fixture: ComponentFixture<RemoveConfirmPopupComponent>;

  beforeEach(() => {
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RemoveConfirmPopupComponent],
      providers: [{ provide: MatDialogRef, useFactory: matDialogRefStub }]
    });
    fixture = TestBed.createComponent(RemoveConfirmPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // describe('onConfirm', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onConfirm();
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
