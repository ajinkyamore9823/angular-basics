import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { AddPopupComponent } from './add-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('AddPopupComponent', () => {
  let component: AddPopupComponent;
  let fixture: ComponentFixture<AddPopupComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({});
    const matDialogRefStub = () => ({ close: () => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [AddPopupComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(AddPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`nodeTypOptions has default value`, () => {
  //   expect(component.nodeTypOptions).toEqual([,]);
  // });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`selectedType has default value`, () => {
    expect(component.selectedType).toEqual(`keyvalue`);
  });

  it(`keyvalue has default value`, () => {
    expect(component.keyvalue).toEqual(`keyvalue`);
  });

  it(`objectKey has default value`, () => {
    expect(component.objectKey).toEqual(`object`);
  });

  // describe('onNoClick', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onNoClick();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('should initialize the component', () => {
  //     component.ngOnInit();
  //   });
  // });

  describe('packageSelected', () => {
    it('should set the selectedType and nodeType properties correctly', () => {
      // Arrange
      const event = { value: 'Add Key Value' };

      // Act
      component.packageSelected(event);

      // Assert
      expect(component.selectedType).toBe('Add Key Value');
      expect(component.nodeType).toBe('Add Key Value');
    });
  });

  describe('onNoClick', () => {
    it('should close the dialog', () => {
      // Arrange
      spyOn(component.dialogRef, 'close');

      // Act
      component.onNoClick();

      // Assert
      expect(component.dialogRef.close).toHaveBeenCalled();
    });
  });

});
