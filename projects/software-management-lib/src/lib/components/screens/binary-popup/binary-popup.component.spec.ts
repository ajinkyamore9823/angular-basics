import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BinaryPopupComponent } from './binary-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { TOASTER_TYPES } from 'common-lib';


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

  it("serverCall else part",()=>{
    const container = jasmine.createSpyObj('container', ['css']);
    const progressBar = jasmine.createSpyObj('progressBar', ['attr']);
  
    (window as any).$ = jasmine.createSpy('$').and.callFake((selector: string) => {
      if (selector === '#disabledBackgroundContainer') {
        return container;
      }
      if (selector === '#progressBar') {
        return progressBar;
      }
    });
  
    const setIntervalSpy = jasmine.createSpy('setInterval').and.callFake((fn, interval) => {
      return setTimeout(fn, interval); 
    });
    const clearIntervalSpy = jasmine.createSpy('clearInterval').and.callFake(clearTimeout);

    global.setInterval = setIntervalSpy;
    global.clearInterval = clearIntervalSpy;
  
    component.progressPercent = 1;
    component.serverCall();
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

  it('should properly update the progress bar and container display', () => {
    const container = jasmine.createSpyObj('container', ['css']);
    const progressBar = jasmine.createSpyObj('progressBar', ['attr']);
  
    (window as any).$ = jasmine.createSpy('$').and.callFake((selector: string) => {
      if (selector === '#disabledBackgroundContainer') {
        return container;
      }
      if (selector === '#progressBar') {
        return progressBar;
      }
    });
  
    const setIntervalSpy = jasmine.createSpy('setInterval').and.callFake((fn, interval) => {
      return setTimeout(fn, interval); 
    });
    const clearIntervalSpy = jasmine.createSpy('clearInterval').and.callFake(clearTimeout);
  
    const originalSetInterval = global.setInterval;
    const originalClearInterval = global.clearInterval;
    global.setInterval = setIntervalSpy;
    global.clearInterval = clearIntervalSpy;
  
    component.progressPercent = -1;
  
    component.serverCall();
  
    expect(progressBar.attr).toHaveBeenCalledWith('max', 100);
    expect(progressBar.attr).toHaveBeenCalledWith('value', 30);
    expect(container.css).toHaveBeenCalledWith('display', 'block');
  
    const intervalCallback = setIntervalSpy.calls.mostRecent().args[0];
    for (let i = 0; i < 10; i++) {
      intervalCallback();
    }
  
    expect(progressBar.attr).toHaveBeenCalledWith('value', 100);
  
    global.setInterval = originalSetInterval;
    global.clearInterval = originalClearInterval;
  });  
  
  it('should set loading state when type is LOADING', () => {
    const data = {
      type: TOASTER_TYPES.LOADING,
      progressPercent: 50
    };

    component = new BinaryPopupComponent(TestBed.inject(MatDialogRef), data);

    expect(component.showLoading).toBeTruthy();
    expect(component.infiniteLoading).toBeFalsy();
    expect(component.progressPercent).toBe(50);
  });
  
  it('should set execute command state when type is EXECUTE_COMMAND', () => {
    const data = {
      type: TOASTER_TYPES.EXECUTE_COMMAND,
      executeCommandData: { hardwareComponent: 'HC1', command: 'cmd', id: 1 }
    };
    component = new BinaryPopupComponent(
      TestBed.inject(MatDialogRef),
      data
    );

    expect(component.showLExecuteCommand).toBeTruthy();
    expect(component.executeCommandData).toEqual(data.executeCommandData);
  });

  it('should set showConfirm based on data.showConfirm', () => {
    const dataWithConfirm = {
      showConfirm: true,
      type: TOASTER_TYPES.SUCCESS
    };
    component = new BinaryPopupComponent(
      TestBed.inject(MatDialogRef),
      dataWithConfirm
    );

    expect(component.showConfirm).toBeTruthy();

    const dataWithoutConfirm = {
      showConfirm: false,
      type: TOASTER_TYPES.SUCCESS
    };
    component = new BinaryPopupComponent(
      TestBed.inject(MatDialogRef),
      dataWithoutConfirm
    );

    expect(component.showConfirm).toBeFalsy();
  });

});
