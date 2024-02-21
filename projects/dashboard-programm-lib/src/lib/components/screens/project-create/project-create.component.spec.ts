import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCreateComponent } from './project-create.component';

describe('CreateProjectComponent', () => {
  let component: ProjectCreateComponent;
  let fixture: ComponentFixture<ProjectCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectCreateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change content options on selection change', () => {
    const event = { selectedIndex: 2 };
    component.selectionChange(event);
  });

  it('should validate project details form', () => {
    component.firstFormGroup.controls['applicationName'].setValue('TestApp');
    component.projectDetailsFormValidation();
  });

  it('should handle image upload', () => {
    const event = {
      target: {
        files: [new File([''], 'test-image.png', { type: 'image/png' })]
      }
    };
    spyOn(console, 'log');
    component.handleImageUpload(event, 0);
    expect(console.log).toHaveBeenCalledWith('Selected image:', jasmine.any(File));
  });

  it('should handle file select', () => {
    const event = {
      target: {
        files: [new File([''], 'test-file.txt', { type: 'text/plain' })]
      }
    };
    component.handleFileSelect(event);
    expect(component.uploadedFileName).toBe('test-file.txt');
  });

  it('should handle add more button click', () => {
    spyOn(console, 'log');
    component.addButtonClicked(new Event('click'));
    expect(console.log).toHaveBeenCalledWith('add more button clicked', true);
  });
});
