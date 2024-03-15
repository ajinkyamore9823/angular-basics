import { ComponentFixture, TestBed, fakeAsync } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing'; // Import RouterTestingModule
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { CreateProgramToolComponent } from './create-program-tool.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

class MockProjectDataResourceService { }
class MockProgramDataResourceService { }


describe('CreateProgramToolComponent', () => {
  let component: CreateProgramToolComponent;
  let fixture: ComponentFixture<CreateProgramToolComponent>;
  let router: Router;
  let intercomService: IntercomService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateProgramToolComponent],
      imports: [RouterTestingModule,
        ReactiveFormsModule,
        MatDialogModule, HttpClientModule],
      providers: [
        { provide: ProjectDataResourceService, useClass: MockProjectDataResourceService },
        { provide: ProgramDataResourceService, useClass: MockProgramDataResourceService }
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateProgramToolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router);
    intercomService = TestBed.inject(IntercomService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call basicInformationValidation when click on upload', () => {
    spyOn(component, 'basicInformationValidation');
    component.saveProject();
    expect(component.basicInformationValidation).toHaveBeenCalled();
  });

  it('should navigate to the specified route with query parameters when cancelClicked is called', fakeAsync(() => {
    spyOn(router, 'navigate').and.stub();
    component.data = { programId: 'testProgramId', programName: 'testProgramName' };
    component.cancelClicked();
    expect(router.navigate).toHaveBeenCalledWith(['/screens/program-management/projects'], { queryParams: { programId: 'testProgramId', programName: 'testProgramName' } });
  }));

  it('should replace multiple spaces with a single space and trim the resulting string', () => {
    const inputElement: HTMLInputElement = document.createElement('input');
    inputElement.value = '   test    multiple    spaces   ';
    component.checkMultipleSpace(inputElement);
    expect(inputElement.value).toEqual('test multiple spaces');
  });

  it('should show toaster with error message if emulator name is missing', () => {
    component.firstFormGroup.controls['emulatorName'].setValue('');
    component.firstFormGroup.controls['emulatorVersion'].setValue('1.0');
    component.firstFormGroup.controls['description'].setValue('Test description');
    component.uploadedFileName = 'test_file.txt';

    spyOn(intercomService, 'showToaster');

    component.basicInformationValidation();

    expect(intercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill information for Emulator Name', TOASTER_TYPES.ERROR);
  });

  it('should show toaster with error message if emulator version is missing', () => {
    component.firstFormGroup.controls['emulatorName'].setValue('Test Emulator');
    component.firstFormGroup.controls['emulatorVersion'].setValue('');
    component.firstFormGroup.controls['description'].setValue('Test description');
    component.uploadedFileName = 'test_file.txt';

    spyOn(intercomService, 'showToaster');

    component.basicInformationValidation();

    expect(intercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill information for Emulator Version', TOASTER_TYPES.ERROR);
  });

  it('should show toaster with error message if description is missing', () => {
    component.firstFormGroup.controls['emulatorName'].setValue('Test Emulator');
    component.firstFormGroup.controls['emulatorVersion'].setValue('1.0');
    component.firstFormGroup.controls['description'].setValue('');
    component.uploadedFileName = 'test_file.txt';

    spyOn(intercomService, 'showToaster');

    component.basicInformationValidation();

    expect(intercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill information for description', TOASTER_TYPES.ERROR);
  });

  it('should show toaster with error message if emulator file is missing', () => {
    component.firstFormGroup.controls['emulatorName'].setValue('Test Emulator');
    component.firstFormGroup.controls['emulatorVersion'].setValue('1.0');
    component.firstFormGroup.controls['description'].setValue('Test description');
    component.uploadedFileName = '';

    spyOn(intercomService, 'showToaster');

    component.basicInformationValidation();

    expect(intercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill information for Emulator File', TOASTER_TYPES.ERROR);
  });

  it('should call uploadEmulatorFile if all information is provided', () => {
    component.firstFormGroup.controls['emulatorName'].setValue('Test Emulator');
    component.firstFormGroup.controls['emulatorVersion'].setValue('1.0');
    component.firstFormGroup.controls['description'].setValue('Test description');
    component.uploadedFileName = 'test_file.txt';

    spyOn(component, 'uploadEmulatorFile');

    component.basicInformationValidation();

    expect(component.uploadEmulatorFile).toHaveBeenCalled();
  });

  it('should update uploadedFileName and emulatorFile properties when a file is selected', () => {
    const mockFile = new File([''], 'test-file.txt', { type: 'text/plain' });
    const mockEvent = {
      target: {
        files: [mockFile]
      }
    };
    component.handleFileSelect(mockEvent);
    expect(component.uploadedFileName).toEqual('test-file.txt');
    expect(component.emulatorFile).toEqual(mockFile);
  });
});
