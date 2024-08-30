import { ComponentFixture, TestBed, fakeAsync, tick, flush, discardPeriodicTasks } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { PopupComponent } from './popup.component';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';

describe('PopupComponent', () => {
  let component: PopupComponent;
  let fixture: ComponentFixture<PopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;

  beforeEach(async () => {
    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef', ['close']);
    const translateServiceSpyObj = jasmine.createSpyObj('TranslateService', ['use', 'instant']);

    await TestBed.configureTestingModule({
      declarations: [PopupComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: dialogRefSpyObj },
        { provide: TranslateService, useValue: translateServiceSpyObj }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<PopupComponent>>;
    translateServiceSpy = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set language based on localStorage', () => {
    const mockLanguage = { code: 'de' };
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(mockLanguage));
    component = new PopupComponent(dialogRefSpy, { type: TOASTER_TYPES.SUCCESS }, translateServiceSpy);
    expect(translateServiceSpy.use).toHaveBeenCalledWith('de');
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
    component = new PopupComponent(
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
    component = new PopupComponent(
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
    component = new PopupComponent(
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
    component = new PopupComponent(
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
    expect(console.log).toHaveBeenCalledWith('Interval cleared');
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
});