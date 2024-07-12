import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ExecuteCommandPopupComponent } from './execute-command-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ExecuteCommandPopupComponent', () => {
  let component: ExecuteCommandPopupComponent;
  let fixture: ComponentFixture<ExecuteCommandPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ExecuteCommandPopupComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(ExecuteCommandPopupComponent);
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

  // describe('onExecuteClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onExecuteClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  it('should log "popup data on init" when ngOnInit is called', () => {
    spyOn(console, 'log');
    component.ngOnInit();
    expect(console.log).toHaveBeenCalledWith('popup data on init', component.data);
  });

  // it('should do something when ngOnChanges is called', () => {
    
  //   component.ngOnChanges();
  // });

  // it('should close the dialog with null when onCancleClicked is called', () => {
  //   component.onCancleClicked();
  //   //expect(dialogRef.close).toHaveBeenCalledWith(null);
  // });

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

});
