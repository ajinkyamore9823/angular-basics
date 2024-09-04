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

  const matDialogStub = () => ({});
  const matDialogRefStub = () => ({ close: () => ({}) });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [AddPopupComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddPopupComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('Default values', () => {
    it('should have default value for showMenu', () => {
      expect(component.showMenu).toBeFalsy();
    });

    it('should have default value for selectedType', () => {
      expect(component.selectedType).toBe('keyvalue');
    });

    it('should have default value for keyvalue', () => {
      expect(component.keyvalue).toBe('keyvalue');
    });

    it('should have default value for objectKey', () => {
      expect(component.objectKey).toBe('object');
    });
  });

  describe('Methods', () => {
    it('should call ngOnInit', () => {
      spyOn(component, 'ngOnInit').and.callThrough();
      component.ngOnInit();
      expect(component.ngOnInit).toHaveBeenCalled();
    });

    it('should set selectedType and nodeType correctly on packageSelected', () => {
      // Arrange
      const event = { value: 'Add Key Value' };

      // Act
      component.packageSelected(event);

      // Assert
      expect(component.selectedType).toBe('Add Key Value');
      expect(component.nodeType).toBe('Add Key Value');
    });

    it('should close the dialog on onNoClick', () => {
      // Arrange
      spyOn(component.dialogRef, 'close');

      // Act
      component.onNoClick();

      // Assert
      expect(component.dialogRef.close).toHaveBeenCalled();
    });
  });
});
