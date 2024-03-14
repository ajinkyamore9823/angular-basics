import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { NewProgramDocumentationComponent } from './new-program-documentation.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';

class MockProjectDataResourceService {
}

describe('NewProgramDocumentationComponent', () => {
  let component: NewProgramDocumentationComponent;
  let fixture: ComponentFixture<NewProgramDocumentationComponent>;
  let router: Router;
  let formBuilder: FormBuilder;



  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewProgramDocumentationComponent ],
      imports: [MatDialogModule,RouterTestingModule,ReactiveFormsModule,MatStepperModule,BrowserAnimationsModule,HttpClientModule],
      providers: [FormBuilder,
        { provide: ProjectDataResourceService, useClass: MockProjectDataResourceService }, 
        ProgramDataResourceService
      ], 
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
