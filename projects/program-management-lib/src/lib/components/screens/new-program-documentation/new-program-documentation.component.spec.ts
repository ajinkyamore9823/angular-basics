import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { NewProgramDocumentationComponent } from './new-program-documentation.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { UntypedFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

class MockProjectDataResourceService {
}

describe('NewProgramDocumentationComponent', () => {
  let component: NewProgramDocumentationComponent;
  let fixture: ComponentFixture<NewProgramDocumentationComponent>;
  let router: Router;
  let formBuilder: UntypedFormBuilder;



  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewProgramDocumentationComponent],
      imports: [MatDialogModule, RouterTestingModule, ReactiveFormsModule, MatStepperModule, BrowserAnimationsModule, HttpClientModule,TranslateModule.forRoot()],
      providers: [UntypedFormBuilder,
        { provide: ProjectDataResourceService, useClass: MockProjectDataResourceService },
        ProgramDataResourceService,
        TranslateService
      ],
    })
      .compileComponents();

    router = TestBed.inject(Router);
    formBuilder = TestBed.inject(UntypedFormBuilder);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewProgramDocumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.firstFormGroup = formBuilder.group({
      documentName: ['', Validators.required],
      documentVersion: ['', Validators.required],
      description: ['', Validators.required],
      author_name: ['', Validators.required]
    });
    component.uploadedFileName = null;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });



  it('should replace multiple spaces with a single space and trim the value', () => {
    const inputElement = document.createElement('input');
    inputElement.value = '   multiple    spaces    here   ';
    component.checkMultipleSpace(inputElement);
    expect(inputElement.value).toBe('multiple spaces here');
  });

  it('should call documentDetailsFormValidation() when saveDocument() is called', () => {
    const documentDetailsFormValidationSpy = spyOn(component, 'documentDetailsFormValidation').and.callThrough();
    component.saveDocument();
    expect(documentDetailsFormValidationSpy).toHaveBeenCalled();
  });

  it('should navigate to the correct route with query params when cancelClicked() is called', () => {
    const navigateSpy = spyOn(router, 'navigate').and.stub();
    const programId = 'testProgramId';
    const programName = 'testProgramName';
    component.data = { programId, programName };
    component.cancelClicked();
    expect(navigateSpy).toHaveBeenCalledWith(['/screens/program-management/projects'], { queryParams: { programId, programName } });
  });

  it('should show toaster for missing form details if form is invalid', () => {
    const showToasterSpy = spyOn(component.intercom, 'showToaster');
    component.documentDetailsFormValidation();
    expect(showToasterSpy).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_INFO_FOR INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_NAME', TOASTER_TYPES.ERROR);
  });

  it('should show toaster for missing document file if no file is uploaded', () => {
    component.firstFormGroup.patchValue({
      documentName: 'Test Document',
      documentVersion: '1.0',
      description: 'Test description',
      author_name: 'Test Author'
    });
    const showToasterSpy = spyOn(component.intercom, 'showToaster');
    component.documentDetailsFormValidation();
    expect(showToasterSpy).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.UPLOAD_DOC_FILE', TOASTER_TYPES.ERROR);
  });

  it('should call uploadDocumentFile() when form is valid and document file is uploaded', () => {
    component.firstFormGroup.patchValue({
      documentName: 'Test Document',
      documentVersion: '1.0',
      description: 'Test description',
      author_name: 'Test Author'
    });
    component.uploadedFileName = 'test_document.pdf';
    const uploadDocumentFileSpy = spyOn(component, 'uploadDocumentFile');
    component.documentDetailsFormValidation();
    expect(uploadDocumentFileSpy).toHaveBeenCalled();
  });

  it('should show toaster for missing document version if document version is not provided', () => {
    component.firstFormGroup.patchValue({
      documentName: 'Test Document',
      description: 'Test description',
      author_name: 'Test Author'
    });
    const showToasterSpy = spyOn(component.intercom, 'showToaster');
    component.documentDetailsFormValidation();
    expect(showToasterSpy).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_INFO_FOR INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_VERSION', TOASTER_TYPES.ERROR);
  });

  it('should show toaster for missing description if description is not provided', () => {
    component.firstFormGroup.patchValue({
      documentName: 'Test Document',
      documentVersion: '1.0',
      author_name: 'Test Author'
    });
    const showToasterSpy = spyOn(component.intercom, 'showToaster');
    component.documentDetailsFormValidation();
    expect(showToasterSpy).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_INFO_FOR INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DESCRIPTION', TOASTER_TYPES.ERROR);
  });

  it('should show toaster for missing author if author name is not provided', () => {
    component.firstFormGroup.patchValue({
      documentName: 'Test Document',
      documentVersion: '1.0',
      description: 'Test description'
    });
    const showToasterSpy = spyOn(component.intercom, 'showToaster');
    component.documentDetailsFormValidation();
    expect(showToasterSpy).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_INFO_FOR INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.AUTHOR' , TOASTER_TYPES.ERROR);
  });

  it('should update uploadedFileName and documentFile when files are selected', () => {
    const file = new File(['test content'], 'test_document.pdf', { type: 'application/pdf' });
    const event = {
      target: {
        files: [file]
      }
    };
    component.handleFileSelect(event);
    expect(component.uploadedFileName).toEqual('test_document.pdf');
    expect(component.documentFile).toEqual(file);
  });



});
