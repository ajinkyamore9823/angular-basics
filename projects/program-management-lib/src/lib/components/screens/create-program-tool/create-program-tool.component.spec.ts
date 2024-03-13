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

  it('should call basicInformationValidation when click on upload', () => {
    spyOn(component, 'basicInformationValidation');
  
    component.saveProject();
  
    expect(component.basicInformationValidation).toHaveBeenCalled();
  });
  
  
});
