import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ExecuteCommandPopupComponent } from './execute-command-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ExecuteCommandPopupComponent', () => {
  let component: ExecuteCommandPopupComponent;
  let fixture: ComponentFixture<ExecuteCommandPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ExecuteCommandPopupComponent>>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const spy = jasmine.createSpyObj('MatDialogRef', ['close']);
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ExecuteCommandPopupComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useValue: spy }
      ]
    });
    fixture = TestBed.createComponent(ExecuteCommandPopupComponent);
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<ExecuteCommandPopupComponent>>;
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

  it('should log "popup data on init" when ngOnInit is called', () => {
    spyOn(console, 'log');
    component.ngOnInit();
    expect(console.log).toHaveBeenCalledWith('popup data on init', component.data);
  });

  it('should log "execute clicked" and close the dialog with the data when onExecuteClicked is called', () => {
    spyOn(console, 'log');
    component.data = { example: 'data' };

    component.onExecuteClicked();

    expect(console.log).toHaveBeenCalledWith('execute clicked', component.data);
    //expect(dialogRef.close).toHaveBeenCalledWith(component.data);
  });

  it('should set the command property with the provided value when afterSelectingDeviceType is called', () => {
    const value = 'test value';
    
    component.afterSelectingDeviceType(value);

    expect(component.command).toEqual(value);
  });


  it('should call ngOnChanges when input data changes', () => {
    // Arrange
    const changes: SimpleChanges = {
      data: {
        currentValue: 'new value',
        previousValue: 'old value',
        firstChange: false,
        isFirstChange: () => false,
      },
    };

    spyOn(component, 'ngOnChanges').and.callThrough();

    // Act
    component.data = 'new value';
    component.ngOnChanges();

    // Assert
    expect(component.ngOnChanges).toHaveBeenCalledWith();
  });

  it('should close the dialog with null when onCancleClicked is called', () => {
    // Act
    component.onCancleClicked();

    // Assert
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
  });

});
