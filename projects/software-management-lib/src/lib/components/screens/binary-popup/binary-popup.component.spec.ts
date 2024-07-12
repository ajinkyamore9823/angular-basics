import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BinaryPopupComponent } from './binary-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

describe('BinaryPopupComponent', () => {
  let component: BinaryPopupComponent;
  let fixture: ComponentFixture<BinaryPopupComponent>;

  beforeEach(async () => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    await TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ BinaryPopupComponent ],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },{ provide: MatDialogRef, useFactory: matDialogRefStub }]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BinaryPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it(`showLoading has default value`, () => {
    expect(component.showLoading).toEqual(false);
  });

  it(`showLExecuteCommand has default value`, () => {
    expect(component.showLExecuteCommand).toEqual(false);
  });

  it('should set "show" to false and close the dialog on onCancleClicked', () => {
    // Create a spy on the MatDialogRef close method to check if it is called
    spyOn(component.dialogRef, 'close');
  
    // Set initial show value to true
    component.show = true;
  
    // Trigger the onCancleClicked method
    component.onCancleClicked();
  
    // Expect show to be false
    expect(component.show).toBeFalsy();
  
    // Expect the MatDialogRef close method to have been called with null argument
    expect(component.dialogRef.close).toHaveBeenCalledWith(null);
  });

  it('should close the dialog with an empty object and emit OnSelectionDone event on onDone', () => {
    // Create a spy on the MatDialogRef close method to check if it is called
    spyOn(component.dialogRef, 'close');
  
    // Create a spy on the OnSelectionDone EventEmitter
    spyOn(component.OnSelectionDone, 'emit');
  
    // Trigger the onDone method
    component.onDone();
  
    // Expect the MatDialogRef close method to have been called with an empty object
    expect(component.dialogRef.close).toHaveBeenCalledWith({});
  
    // Expect the OnSelectionDone EventEmitter to have been emitted
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });

  it('should close the dialog with an empty object on onClose', () => {
    // Create a spy on the MatDialogRef close method to check if it is called
    spyOn(component.dialogRef, 'close');
  
    // Trigger the onClose method
    component.onClose();
  
    // Expect the MatDialogRef close method to have been called with an empty object
    expect(component.dialogRef.close).toHaveBeenCalledWith({});
  });

  it('should close the dialog with a success data object and emit OnSelectionDone event on onconfirmClicked', () => {
    // Create a spy on the MatDialogRef close method to check if it is called
    spyOn(component.dialogRef, 'close');
  
    // Create a spy on the OnSelectionDone EventEmitter
    spyOn(component.OnSelectionDone, 'emit');
  
    // Trigger the onconfirmClicked method
    component.onconfirmClicked();
  
    // Expect the MatDialogRef close method to have been called with a data object containing "success"
    expect(component.dialogRef.close).toHaveBeenCalledWith({ data: 'success' });
  
    // Expect the OnSelectionDone EventEmitter to have been emitted
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });

  
});
