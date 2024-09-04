import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SuccessPopupComponent } from './success-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('SuccessPopupComponent', () => {
  let component: SuccessPopupComponent;
  let fixture: ComponentFixture<SuccessPopupComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<SuccessPopupComponent>>;

  beforeEach(async () => {
    // Create a mock for MatDialogRef
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [ SuccessPopupComponent ],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        // Provide a default value for MAT_DIALOG_DATA
        { provide: MAT_DIALOG_DATA, useValue: {} }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessPopupComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    fixture.detectChanges(); // Trigger ngOnInit

    expect(component.btnText).toBe('Create New Group ');
    expect(component.cardTitle).toBe('');
  });

  it('should call dialogRef.close(true) when onBtnClicked is called', () => {
    component.onBtnClicked();

    expect(mockDialogRef.close).toHaveBeenCalledWith(true);
  });

  it('should call dialogRef.close(null) when onCancleClicked is called', () => {
    component.onCancleClicked();

    expect(mockDialogRef.close).toHaveBeenCalledWith(null);
  });
});
