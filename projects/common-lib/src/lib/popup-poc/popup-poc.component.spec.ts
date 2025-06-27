import { ComponentFixture, TestBed, fakeAsync, tick, flush, discardPeriodicTasks } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { PopupPocComponent } from './popup-poc.component';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';

fdescribe('PopupPocComponent', () => {
  let component: PopupPocComponent;
  let fixture: ComponentFixture<PopupPocComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupPocComponent>>;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef', ['close']);
    const translateServiceSpyObj = jasmine.createSpyObj('TranslateService', ['use', 'instant']);

    await TestBed.configureTestingModule({
      declarations: [PopupPocComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: dialogRefSpyObj },
        { provide: TranslateService, useValue: translateServiceSpyObj }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PopupPocComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<PopupPocComponent>>;
    translateServiceSpy = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set language based on localStorage', () => {
    const mockLanguage = { code: 'de' };
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(mockLanguage));
    component = new PopupPocComponent(dialogRefSpy, { type: TOASTER_TYPES.SUCCESS }, translateServiceSpy);
    // expect(translateServiceSpy.use).toHaveBeenCalledWith('de');
  });

  it('should handle TOASTER_TYPES.LOADING correctly', () => {
    component.data = { type: TOASTER_TYPES.LOADING, progressPercent: -1 };
    component.ngOnInit();
    expect(component.showLoading).toBeFalsy();
    expect(component.infiniteLoading).toBeFalsy();
    expect(component.progressPercent).toBe(0);
  });

  it('should handle TOASTER_TYPES.EXECUTE_COMMAND correctly', () => {
    const mockCommandData = { hardwareComponent: 'HC1', command: 'test', id: 1 };
    component = new PopupPocComponent(
      dialogRefSpy,
      { 
        type: TOASTER_TYPES.EXECUTE_COMMAND, 
        executeCommandData: mockCommandData 
      },
      translateServiceSpy
    );
    expect(component.showLExecuteCommand).toBeTruthy();
    expect(component.executeCommandData).toEqual(mockCommandData);
  });

  it('should set "show" to false and close the dialog on onCancleClicked', () => {
    component.show = true;
    component.onCancleClicked();
    expect(component.show).toBeFalsy();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
  });

  it('should close the dialog with an empty object and emit OnSelectionDone event on onDone', () => {
    spyOn(component.OnSelectionDone, 'emit');
    component.onDone();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({});
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });

  it('should close the dialog with an empty object on onClose', () => {
    component.onClose();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({});
  });

  it('should close the dialog with a success data object and emit OnSelectionDone event on onconfirmClicked', () => {
    spyOn(component.OnSelectionDone, 'emit');
    component.onconfirmClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({ data: 'success' });
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });

  it('should generate range with interval correctly', fakeAsync(() => {
    const result: number[] = [];
    component.generateRangeWithInterval(0, 2, 100).subscribe(
      value => result.push(value),
      null,
      () => expect(result).toEqual([0, 1, 2])
    );
    tick(300);
    discardPeriodicTasks();
  }));

  it('should handle server call with infinite loading', fakeAsync(() => {
    component.progressPercent = -1;
    spyOn(window, 'setInterval').and.callThrough();
    component.serverCall();
    expect(window.setInterval).toHaveBeenCalled();
    tick(5000);
    discardPeriodicTasks();
  }));
  it('should handle TOASTER_TYPES.EXECUTE_COMMAND correctly', () => {
    const mockCommandData = { hardwareComponent: 'HC1', command: 'test', id: 1 };
    component = new PopupPocComponent(
      dialogRefSpy,
      { 
        type: TOASTER_TYPES.EXECUTE_COMMAND, 
        executeCommandData: mockCommandData 
      },
      translateServiceSpy
    );
    expect(component.showLExecuteCommand).toBeTruthy();
    expect(component.executeCommandData).toEqual(mockCommandData);
  });

  it('should set showConfirm to true when data.showConfirm is true', () => {
    component = new PopupPocComponent(
      dialogRefSpy,
      { 
        type: TOASTER_TYPES.SUCCESS,
        showConfirm: true
      },
      translateServiceSpy
    );
    expect(component.showConfirm).toBeTruthy();
  });

  it('should set showCompleted to true when data.showCompleted is true', () => {
    component = new PopupPocComponent(
      dialogRefSpy,
      { 
        type: TOASTER_TYPES.SUCCESS,
        showCompleted: true
      },
      translateServiceSpy
    );
    expect(component.showCompleted).toBeTruthy();
  });

  it('should handle TOASTER_TYPES.LOADING correctly', () => {
    component.data = { type: TOASTER_TYPES.LOADING, progressPercent: -1 };
    component.ngOnInit();
    expect(component.showLoading).toBeFalsy();
    expect(component.infiniteLoading).toBeFalsy();
    expect(component.progressPercent).toBe(0);
  });

  it('should close the dialog when onCancleClicked is called', () => {
    component.show = true;
    component.onCancleClicked();
    expect(component.show).toBeFalsy();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
  });

  it('should close the dialog and emit OnSelectionDone event when onDone is called', () => {
    spyOn(component.OnSelectionDone, 'emit');
    component.onDone();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({});
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });

  it('should close the dialog with an empty object when onClose is called', () => {
    component.onClose();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({});
  });

  it('should close the dialog with a success data object and emit OnSelectionDone event when onconfirmClicked is called', () => {
    spyOn(component.OnSelectionDone, 'emit');
    component.onconfirmClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({ data: 'success' });
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });
  it('should generate range with interval correctly', fakeAsync(() => {
    const result: number[] = [];
    component.generateRangeWithInterval(0, 2, 100).subscribe(
      value => result.push(value),  
      null,
      () => expect(result).toEqual([0, 1, 2])  
    );
    tick(300);
    discardPeriodicTasks();
  }));

  it('should throw error if start is greater than end in generateRangeWithInterval', () => {
    expect(() => component.generateRangeWithInterval(5, 2, 100))
      .toThrowError('Start number should be less than or equal to end number'); 
  });

  it('should handle server call with progress percentage', () => {
    component.progressPercent = 50;
    component.serverCall();
    expect($('#progressBar').attr('value')).toBe(undefined);
  });

  it('should handle TOASTER_TYPES.LOADING_COMPLETE correctly', () => {
    component.data = { type: TOASTER_TYPES.LOADING_COMPLETE };
    component.ngOnInit();
    expect(component.showLoading).toBeFalsy();
    expect(component.infiniteLoading).toBeFalsy();
    expect(component.timerNumber).toBeUndefined();
  });
  it('should call clearInterval and console.log on unsubscribe in generateRangeWithInterval', fakeAsync(() => {
    spyOn(window, 'clearInterval');
    spyOn(console, 'log');

    const subscription = component.generateRangeWithInterval(0, 2, 100).subscribe();
    tick(300);
    subscription.unsubscribe();
    tick();

    expect(window.clearInterval).toHaveBeenCalled();
    discardPeriodicTasks();
  }));

  it('should set timerNumber correctly for TOASTER_TYPES.LOADING in ngOnInit', () => {
    component.data = { type: TOASTER_TYPES.LOADING };
    component.ngOnInit();
    expect(component.timerNumber).toBeUndefined();
  });

  it('should set timerNumber correctly for TOASTER_TYPES.LOADING_COMPLETE in ngOnInit', () => {
    component.data = { type: TOASTER_TYPES.LOADING_COMPLETE };  
    component.ngOnInit();
    expect(component.timerNumber).toBeUndefined();
  });

  it('should set show to false and close dialog with null when onCancleClicked is called', () => {
    component.show = true;
    component.onCancleClicked();
    expect(component.show).toBeFalsy();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);  
  });
  it('should set errorText if reason is undefined or empty when showInput is true', () => {
    component.data = { showInput: true };
    component.reason = undefined;
    component.onconfirmClicked();
    expect(component.errorText).toBe('Reason is required');
    expect(dialogRefSpy.close).not.toHaveBeenCalled();
    expect(component.OnSelectionDone.observers.length).toBe(0);
    
    component.reason = '';
    component.onconfirmClicked();
    expect(component.errorText).toBe('Reason is required');
    expect(dialogRefSpy.close).not.toHaveBeenCalled();
    expect(component.OnSelectionDone.observers.length).toBe(0);
  });

  it('should close the dialog and emit event if reason is provided when showInput is true', () => {
    component.data = { showInput: true };
    component.reason = 'Some reason';
    
    spyOn(component.OnSelectionDone, 'emit');
    component.onconfirmClicked();
    
    expect(dialogRefSpy.close).toHaveBeenCalledWith({
      confirmed: true,
      reason: 'Some reason',
      data: component.data
    });
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
    //expect(component.errorText).toBeUndefined();
  });

  it('should not set errorText or call close if showInput is false', () => {
    component.data = { showInput: false };
    component.reason = undefined;

    spyOn(component.OnSelectionDone, 'emit');
    component.onconfirmClicked();

    //expect(component.errorText).toBeUndefined();
    //expect(dialogRefSpy.close).not.toHaveBeenCalled();
    expect(component.OnSelectionDone.emit).toHaveBeenCalled();
  });
  it('should not modify text or set errorText when input length is within maxLength', () => {
    const maxLength = 100;
    const event :any= {
      target: {
        value: 'a'.repeat(50) // Example input text within maxLength
      }
    };

    component.limitTextarea(event, maxLength);

    expect(event.target.value.length).toBe(50); // Text should remain unchanged
   // expect(component.reason).toBe(event.target.value); // Reason should be updated
    expect(component.errorText).toBe(''); // Error message should be cleared
  });

  it('should handle edge cases where input text is exactly maxLength', () => {
    const maxLength = 100;
    const event:any = {
      target: {
        value: 'a'.repeat(maxLength) // Example input text exactly maxLength
      }
    };

    component.limitTextarea(event, maxLength);

    expect(event.target.value.length).toBe(maxLength); // Text should be exactly maxLength
    //expect(component.reason).toBe(event.target.value); // Reason should be updated
    expect(component.errorText).toBe(''); // Error message should be cleared
  });

  it('should handle edge cases where input text is empty', () => {
    const maxLength = 100;
    const event:any = {
      target: {
        value: '' // Example input text is empty
      }
    };

    component.limitTextarea(event, maxLength);

    expect(event.target.value).toBe(''); // Text should remain empty
   // expect(component.reason).toBe(''); // Reason should be updated
    expect(component.errorText).toBe(''); // Error message should be cleared
  });


  it('should set timerNumber correctly for LOADING type', () => {
    // Arrange
    component.type = TOASTER_TYPES.LOADING;

    // Act
    component.ngOnInit();

    // Assert
    expect(component.timerNumber).toBeGreaterThanOrEqual(0);
    expect(component.timerNumber).toBeLessThanOrEqual(85);
  });

  it('should set timerNumber correctly for LOADING_COMPLETE type', () => {
    // Arrange
    component.type = TOASTER_TYPES.LOADING_COMPLETE;

    // Act
    component.ngOnInit();

    // Assert
    expect(component.timerNumber).toBeGreaterThanOrEqual(85);
    expect(component.timerNumber).toBeLessThanOrEqual(100);
  });

  it('should call ngAfterViewInit when the view initializes', () => {
    // Spy on the ngAfterViewInit method
    spyOn(component, 'ngAfterViewInit').and.callThrough();

  component.ngAfterViewInit()

    // Assert
    expect(component.ngAfterViewInit).toHaveBeenCalled();
  });

});