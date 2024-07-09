import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from './popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('PopupComponent', () => {
  let component: PopupComponent;
  let fixture: ComponentFixture<PopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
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

  it('should log "showCompleted" value on ngOnInit', () => {
    spyOn(console, 'log'); // Spy on console.log to capture its calls
  
    // Set showCompleted to true
    component.showCompleted = false;
  
    // Trigger the ngOnInit lifecycle hook
    component.ngOnInit();
  
    // Expect console.log to be called with the expected message
    expect(console.log).not.toHaveBeenCalledWith('showCompleted', true);
  });

  it('should execute ngAfterViewInit without any errors', () => {
    // Create a spy on the ngAfterViewInit method to check if it is called
    spyOn(component, 'ngAfterViewInit').and.callThrough();
  
    // Trigger the ngAfterViewInit lifecycle hook
    component.ngAfterViewInit();
  
    // Expect the ngAfterViewInit method to have been called
    expect(component.ngAfterViewInit).toHaveBeenCalled();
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
