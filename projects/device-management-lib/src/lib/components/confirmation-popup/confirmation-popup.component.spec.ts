import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;

  beforeEach(() => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    TestBed.configureTestingModule({
      imports: [MatDialogModule, TranslateModule.forRoot()],
      declarations: [ConfirmationPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: dialogRefSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('Methods', () => {
    it('should call dialogRef.close(true) when onBtnClicked is called', () => {
      component.onBtnClicked();
      expect(dialogRefSpy.close).toHaveBeenCalledWith(true);
    });

    it('should call dialogRef.close(null) when onCancleClicked is called', () => {
      component.onCancleClicked();
      expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
    });
  });

  describe('ngOnInit', () => {
    it('should set btnText and cardTitle correctly when data.create is true', () => {
      component.data = { create: true };
      component.ngOnInit();
      expect(component.btnText).toBe('COMMON.YES');
      expect(component.cardTitle).toBe('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NEW_DEVICE_GROUP');
    });

    it('should set btnText and cardTitle correctly when data.create is false', () => {
      component.data = { create: false };
      component.ngOnInit();
      expect(component.btnText).toBe('COMMON.SAVE');
      expect(component.cardTitle).toBe('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.EDIT_DEVICE_GROUP');
    });
  });
});
