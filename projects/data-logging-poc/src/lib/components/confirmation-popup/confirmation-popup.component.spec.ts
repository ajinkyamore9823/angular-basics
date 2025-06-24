import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';

fdescribe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;

  beforeEach( () => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

     TestBed.configureTestingModule({
      declarations: [ ConfirmationPopupComponent ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: dialogRefSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();
    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });



  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set button text and card title based on data.create', () => {
    // Test for create scenario
    component.data = { create: true, popupType: 'someType' };
    component.ngOnInit();
    expect(component.btnText).toBe('Yes');
    expect(component.cardTitle).toBe('New Device Group');

    // Test for edit scenario
    component.data = { create: false, popupType: 'someType' };
    component.ngOnInit();
    expect(component.btnText).toBe('Save');
    expect(component.cardTitle).toBe('Edit Device Group');
  });

  it('should emit onClickYes event and close the dialog with ok action', () => {
    spyOn(component.onClickYes, 'emit');
    component.data = { popupType: 'someType' };
    component.onBtnClicked();
    expect(component.onClickYes.emit).toHaveBeenCalled();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({ popupType: 'someType', action: 'ok' });
  });

  it('should close the dialog with cancel action when onCancelClicked is called', () => {
    component.data = { popupType: 'someType' };
    component.onCancleClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({ popupType: 'someType', action: 'cancel ' });
  });

});
