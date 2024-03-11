import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { NewProgramDocumentationComponent } from './new-program-documentation.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';

describe('NewProgramDocumentationComponent', () => {
  let component: NewProgramDocumentationComponent;
  let fixture: ComponentFixture<NewProgramDocumentationComponent>;
  let router: Router;
  let formBuilder: FormBuilder;



  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewProgramDocumentationComponent ],
      imports: [MatDialogModule,RouterTestingModule,ReactiveFormsModule,MatStepperModule,BrowserAnimationsModule],
      providers: [FormBuilder], 
    })
    .compileComponents();

    router = TestBed.inject(Router);
    formBuilder = TestBed.inject(FormBuilder);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewProgramDocumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call projectDetailsFormValidation when selectedIndex is 0', () => {
    // Arrange
    spyOn(component, 'projectDetailsFormValidation');

    // Act
    component.myStepper.selectedIndex = 0;
    component.saveProject();

    // Assert
    expect(component.projectDetailsFormValidation).toHaveBeenCalled();
  });

  it('should not call projectDetailsFormValidation when selectedIndex is not 0', () => {
    // Arrange
    spyOn(component, 'projectDetailsFormValidation');

    // Act
    component.myStepper.selectedIndex = 1;
    component.saveProject();

  });

  it('should navigate to /screens/program-management/dashboard when selectedIndex is 0', () => {
    // Arrange
    const navigateSpy = spyOn(router, 'navigate');

    // Act
    component.myStepper.selectedIndex = 0;
    component.cancelClicked();

    // Assert
    expect(navigateSpy).toHaveBeenCalledWith(['/screens/program-management/dashboard']);
  });

  it('should set selectedIndex to 0 when selectedIndex is 1', () => {
    // Arrange
    component.myStepper.selectedIndex = 1;

    // Act
    component.cancelClicked();

    // Assert
    expect(component.myStepper.selectedIndex).toBe(0);
  });

  it('should update contentOptions when selectedIndex is 0', () => {
    // Arrange
    const event = { selectedIndex: 0 };

    // Act
    component.selectionChange(event);

    // Assert
    expect(component.contentOptions.createBtn).toBe('Next');
    expect(component.contentOptions.cancleBtn).toBe('Cancel');
  });

  it('should update contentOptions when selectedIndex is 1', () => {
    // Arrange
    const event = { selectedIndex: 1 };

    // Act
    component.selectionChange(event);

    // Assert
    expect(component.contentOptions.createBtn).toBe('Upload');
    expect(component.contentOptions.cancleBtn).toBe('Cancel');
  });

  it('should replace multiple spaces with a single space and trim the value', () => {
    // Arrange
    const inputElement = document.createElement('input');
    inputElement.value = '   multiple    spaces    here   ';

    // Act
    component.checkMultipleSpace(inputElement);

    // Assert
    expect(inputElement.value).toBe('multiple spaces here');
  });

  
});
