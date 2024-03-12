import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing'; // Import RouterTestingModule

import { CreateProgramToolComponent } from './create-program-tool.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';

describe('CreateProgramToolComponent', () => {
  let component: CreateProgramToolComponent;
  let fixture: ComponentFixture<CreateProgramToolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateProgramToolComponent ],
      imports: [ RouterTestingModule,
        ReactiveFormsModule,
        MatDialogModule] // Add RouterTestingModule to the imports array
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateProgramToolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call basicInformationValidation when stepper index is 0', () => {
    spyOn(component, 'basicInformationValidation');
    component.myStepper.selectedIndex = 0;
  
    component.saveProject();
  
    expect(component.basicInformationValidation).toHaveBeenCalled();
  });
  
  it('should call emulatorValidation when stepper index is 1', () => {
    spyOn(component, 'emulatorValidation');
  
    component.myStepper.selectedIndex = 1;
  
    component.saveProject();
  
    expect(component.emulatorValidation).toHaveBeenCalled();
  });

  it('should update contentOptions when selectedIndex is 1', () => {
    const event = { selectedIndex: 1 };
    component.contentOptions = { createBtn: 'Next', cancleBtn: 'Cancel',
    tab: 'New Tool',
    onCreateClicked: 'saveProject.bind(this)',
    onCancleClicked: 'this.cancelClicked.bind(this)' };
  
    component.selectionChange(event);
  
    expect(component.contentOptions.createBtn).toEqual('Update');
    expect(component.contentOptions.cancleBtn).toEqual('Back');
  });
  
  it('should update contentOptions when selectedIndex is not 0', () => {
    const event = { selectedIndex: 0 };
    component.contentOptions = { createBtn: 'Submit', cancleBtn: 'Back' ,
    tab: 'New Tool',
    onCreateClicked: 'saveProject.bind(this)',
    onCancleClicked: 'this.cancelClicked.bind(this)' };
  
    component.selectionChange(event);
  
    expect(component.contentOptions.createBtn).toEqual('Next');
    expect(component.contentOptions.cancleBtn).toEqual('Cancel');
  });
});
