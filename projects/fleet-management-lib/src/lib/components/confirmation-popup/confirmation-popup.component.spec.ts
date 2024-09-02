import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;

  beforeEach(async () => {
    // Create a mock for MatDialogRef
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [ ConfirmationPopupComponent ],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef }
      ]
    }).compileComponents();
  });

  function createComponentWithData(data: any): ComponentFixture<ConfirmationPopupComponent> {
    // Override MAT_DIALOG_DATA for each test case
    TestBed.overrideProvider(MAT_DIALOG_DATA, { useValue: data });

    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Apply changes

    return fixture;
  }

  it('should create the component with data.create = true', () => {
    createComponentWithData({ create: true, popupType: 'test' });

    expect(component).toBeTruthy();
    expect(component.btnText).toBe('Yes');
    expect(component.cardTitle).toBe('New Device Group');
  });

  it('should initialize with correct button text and card title when data.create is false', () => {
    createComponentWithData({ create: false, popupType: 'test' });

    expect(component.btnText).toBe('Save');
    expect(component.cardTitle).toBe('Edit Device Group');
  });

  it('should close the dialog and emit event when onBtnClicked is called', () => {
    createComponentWithData({ create: true, popupType: 'test' });

    spyOn(component.onClickYes, 'emit');
    component.onBtnClicked();

    expect(mockDialogRef.close).toHaveBeenCalledWith({ popupType: 'test' });
    expect(component.onClickYes.emit).toHaveBeenCalled();
  });

  it('should close the dialog when onCancleClicked is called', () => {
    createComponentWithData({ create: true, popupType: 'test' });

    component.onCancleClicked();

    expect(mockDialogRef.close).toHaveBeenCalledWith({ popupType: 'test' });
  });
});
