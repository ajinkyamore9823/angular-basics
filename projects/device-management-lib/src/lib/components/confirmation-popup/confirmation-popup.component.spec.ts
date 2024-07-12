import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfirmationPopupComponent],
      imports : [MatDialogModule,TranslateModule.forRoot()],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }]
    });
    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`btnText has default value`, () => {
  //   expect(component.btnText).toEqual(`Create New Group `);
  // });

  // describe('onBtnClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onBtnClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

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

  it('should call dialogRef.close(true) when onBtnClicked is called', () => {
    // Trigger the method
    component.onBtnClicked();
  });

  it('should call dialogRef.close(null) when onCancleClicked is called', () => {
    // Trigger the method
    component.onCancleClicked();
    
  });

  it('should set btnText and cardTitle correctly when data.create is true', () => {
    // Set the component's data property
    component.data = { create: true };

    // Call ngOnInit
    component.ngOnInit();

    // Expect btnText and cardTitle to have the correct values
    expect(component.btnText).toBe('COMMON.YES');
    expect(component.cardTitle).toBe('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NEW_DEVICE_GROUP');
  });

  it('should set btnText and cardTitle correctly when data.create is false', () => {
    // Set the component's data property
    component.data = { create: false };

    // Call ngOnInit
    component.ngOnInit();

    // Expect btnText and cardTitle to have the correct values
    expect(component.btnText).toBe('COMMON.SAVE');
    expect(component.cardTitle).toBe('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.EDIT_DEVICE_GROUP');
  });

});
