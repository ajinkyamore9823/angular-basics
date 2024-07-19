import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { RemoveConfirmPopupComponent } from './remove-confirm-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('RemoveConfirmPopupComponent', () => {
  let component: RemoveConfirmPopupComponent;
  let fixture: ComponentFixture<RemoveConfirmPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<RemoveConfirmPopupComponent>>;

  beforeEach(() => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RemoveConfirmPopupComponent],
      providers: [{ provide: MatDialogRef, useFactory: matDialogRefStub }]
    });
    fixture = TestBed.createComponent(RemoveConfirmPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<RemoveConfirmPopupComponent>>;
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

  it('should call ngOnInit() without errors', () => {
    expect(() => {
      component.ngOnInit();
    }).not.toThrow();
  });

  // it('should call dialogRef.close(false) on onClose()', () => {
  //   component.onClose();

  //   //expect(dialogRefSpy.close).toHaveBeenCalledWith(false);
  // });

  // it('should call dialogRef.close(true) on onConfirm()', () => {
  //   component.onConfirm();

  //   //expect(dialogRefSpy.close).toHaveBeenCalledWith(true);
  // });

});
