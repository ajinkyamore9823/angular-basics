import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProgramComponent } from './create-program.component';
import { RouterTestingModule } from '@angular/router/testing';
import { UntypedFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProgramDataResourceService, ProgramRespDTO } from 'api-lib';
import { HttpClientModule, HttpEvent, HttpResponse } from '@angular/common/http';
import { MatStepper } from '@angular/material/stepper';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('CreateProgramComponent', () => {
  let component: CreateProgramComponent;
  let fixture: ComponentFixture<CreateProgramComponent>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let mockMatDialog: jasmine.SpyObj<MatDialog>;
  let mockProgramDataResourceService: jasmine.SpyObj<ProgramDataResourceService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockMatStepper: jasmine.SpyObj<MatStepper>;



  beforeEach(async () => {

    mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
    mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockProgramDataResourceService = jasmine.createSpyObj('ProgramDataResourceService', ['createProgramDataUsingPOST']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockMatStepper = jasmine.createSpyObj('MatStepper', ['previous']);


    await TestBed.configureTestingModule({
      declarations: [ CreateProgramComponent ],
      imports: [RouterTestingModule,ReactiveFormsModule,MatDialogModule,HttpClientModule,TranslateModule.forRoot()],
      providers: [ProgramDataResourceService, UntypedFormBuilder,
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: ProgramDataResourceService, useValue: mockProgramDataResourceService },
        { provide: Router, useValue: mockRouter },
        TranslateService
        ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.firstFormGroup = new UntypedFormBuilder().group({
      programName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      description: ['', Validators.required],
      locals: ['', Validators.required],
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call programDetailsFormValidation when saveProject is called with selectedIndex 0', () => {
    const matStepperMock: MatStepper = jasmine.createSpyObj('MatStepper', ['selectedIndex']);
    (matStepperMock as any).selectedIndex = 0;
    component.myStepper = matStepperMock;
    spyOn(component, 'programDetailsFormValidation');
    component.saveProject();
    expect(component.programDetailsFormValidation).toHaveBeenCalled();
  });

  it('should show toaster for missing details when form is invalid', () => {
    component.firstFormGroup.get('programName').setValue('');
      const markAllAsTouchedSpy = spyOn(component.firstFormGroup, 'markAllAsTouched');
      component.programDetailsFormValidation();
  
      expect(component.firstFormGroup.invalid).toBeTruthy();
    expect(markAllAsTouchedSpy).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PLEASE_FILL',
      'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.FILL_INFO_FOR INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.APPLICATION_NAME',
      TOASTER_TYPES.ERROR
    );
  });

  it('should replace multiple spaces with a single space and trim the value', () => {
    const inputElement = {
      value: '   This   is    a    test   input.   '
    };
      component.checkMultipleSpace(inputElement);
      expect(inputElement.value).toBe('This is a test input.');
  });

  it('should update createBtn property when selectedIndex is 0', () => {
    const event = { selectedIndex: 0 };
      component.selectionChange(event);
      expect(component.contentOptions.createBtn).toBe('Submit');
  });
  
  it('should navigate to "/screens/program-management/programs" if selectedIndex is not 1', () => {
    component.myStepper.selectedIndex = 0;
    component.cancelClicked();
    expect(mockMatStepper.previous).not.toHaveBeenCalled(); 
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/screens/program-management/programs']);
  });
  
  it('should save the program when confirmation is successful', () => {
    mockMatDialog.open.and.returnValue({
      afterClosed: () => of({ data: 'success' })
    } as any);
  
    const requestJSON = {
    };
  
    const successResponse: HttpEvent<ProgramRespDTO> = new HttpResponse({
      body: { successMessage: 'Program Created successfully. !' },
      status: 200, 
    });
      mockProgramDataResourceService.createProgramDataUsingPOST.and.returnValue(of(successResponse));
      component.saveProgram(requestJSON);
  
    expect(mockMatDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ disableClose: false }));
    expect(mockProgramDataResourceService.createProgramDataUsingPOST).toHaveBeenCalledWith(requestJSON);
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUCCESS', 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_CREATED', TOASTER_TYPES.SUCCESS);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/screens/program-management/programs']);
  });
  
  it('should handle program creation failure', () => {
    mockMatDialog.open.and.returnValue({
      afterClosed: () => of({ data: 'failure' })
    } as any);
  
    const requestJSON = {
    };
  
    const errorResponse = {
      status: 403,
      error: { detail: 'Access Denied' }
    };
    mockProgramDataResourceService.createProgramDataUsingPOST.and.returnValue(throwError(errorResponse));
    component.saveProgram(requestJSON);
  
    expect(mockMatDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ disableClose: false }));
    expect(mockProgramDataResourceService.createProgramDataUsingPOST).not.toHaveBeenCalledWith(requestJSON);
    expect(mockIntercomService.showToaster).not.toHaveBeenCalledWith('Access Denied', 'Your current role doesn’t have permission to perform the respective action please contact the administrator', TOASTER_TYPES.ERROR);
  });
  
  
});
