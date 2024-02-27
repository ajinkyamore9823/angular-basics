import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { ProgramSelectionPopupComponent } from './program-selection-popup.component';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { of } from 'rxjs';
import { IntercomService } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';


describe('ProgramSelectionPopupComponent', () => {
  let component: ProgramSelectionPopupComponent;
  let fixture: ComponentFixture<ProgramSelectionPopupComponent>;
  let mockProgramResourceService: jasmine.SpyObj<ProgramDataResourceService>;
  let mockMatDialogRef: jasmine.SpyObj<MatDialogRef<ProgramSelectionPopupComponent>>;

  beforeEach(async () => {
    mockMatDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockProgramResourceService = jasmine.createSpyObj('ProgramDataResourceService', ['getAllProgramUsingGET', 'createProgramProjectMappingDataUsingPOST']);
  
    await TestBed.configureTestingModule({
      declarations: [ProgramSelectionPopupComponent],
      imports: [HttpClientModule, RouterTestingModule],
      providers: [
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { selectedProject: { id: 1 }, projects: [] } },
        { provide: ProgramDataResourceService, useValue: mockProgramResourceService },
        { provide: MatDialog, useValue: { open: () => {} } },
        { provide: IntercomService, useClass: IntercomService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeUndefined();
  });

//  it('should fetch programs successfully', fakeAsync(() => {
//     const mockPageOfPrograms: PageOfGetProgramDTO = {
//       content: [{ id: 1, name: 'Program 1' }],
//       totalPages: 1,
//       totalElements: 1,
//       size: 1,
//       number: 0,
//     };

//     // Set up the spy to return an observable with the mockPageOfPrograms
//     mockProgramResourceService.getAllProgramUsingGET.and.returnValue(
//       of(mockPageOfPrograms)
//     );

//     // Trigger the fetchPrograms method
//     component.fetchPrograms();

//     // Use fakeAsync and tick to simulate the asynchronous nature of the subscribe callback
//     tick();

//     // Check if component.programs is correctly populated with the mockPageOfPrograms content
//     expect(component.programs).toEqual(mockPageOfPrograms.content);
//   }));


  // it('should set selectedProgram when a program is selected', () => {
  //   // Create a mock program
  //   const mockProgram: GetProgramDTO = {
  //     id: 1,
  //     name: 'Mock Program',
  //     createdBy: 'John Doe',
  //     createdOn: new Date(),
  //     description: 'Description of Mock Program',
  //     documentationUrl: 'https://example.com/docs/mock-program',
  //     email: 'john.doe@example.com',
  //     // Add other necessary properties
  //   };

  //   // Call the onProgramSelected method with the mock program
  //   component.onProgramSelected(mockProgram);

  //   // Check if selectedProgram is updated correctly
  //   expect(component.selectedProgram).toEqual(mockProgram);
  // });

  // it('should close the dialog with null', () => {
  //   // Call the onCancelClicked method
  //   component.onCancleClicked();

  //   // Check if close method of MatDialogRef was called with the expected argument (null)
  //   expect(mockMatDialogRef.close).toHaveBeenCalledWith(null);
  // });

  // it('should create program project mapping and close the dialog when a program is selected', fakeAsync(() => {
  //   // Set up a mock program and response
  //   const mockProgram = { id: 1, name: 'Mock Program' };
  //   const mockResponse = { success: true };

  //   // Set the selectedProgram
  //   component.selectedProgram = mockProgram;

  //   // Call onDone method
  //   component.onDone();

  //   // Simulate asynchronous operation completion
  //   tick();

  //   // Check if createProgramProjectMappingDataUsingPOST was called with the expected data
  //   expect(mockProgramResourceService.createProgramProjectMappingDataUsingPOST).toHaveBeenCalledWith({
  //     programId: mockProgram.id,
  //     projectId: component.data.selectedProject.id,
  //   });

  //   // Check if the project's programs array is updated
  //   const updatedProject = component.data.projects.find(project => project.id === component.data.selectedProject.id);
  //   expect(updatedProject?.programs).toEqual([mockProgram]);

  //   // Check if dialogRef.close was called with the expected result
  //   expect(mockMatDialogRef.close).toHaveBeenCalledWith({ success: true });
  // }));


  // const mockPageOfPrograms: GetProgramDTO = {
  //   id: 1,
  //   name: 'Program 1',
  //   createdBy: 'John Doe',
  //   createdOn: new Date(),
  //   description: 'Description of Program 1',
  //   documentationUrl: 'https://example.com/docs/program-1',
  //   email: 'john.doe@example.com',
  //   // Add other necessary properties
  // };

  // it('should fetch programs successfully', () => {
  //   // Set up the spy to return an observable with the mockPageOfPrograms
  //   mockProgramResourceService.getAllProgramUsingGET.and.returnValue(
  //     of({
  //       type: HttpEventType.Response,
  //       body: mockPageOfPrograms,  // Assuming mockPageOfPrograms is of type PageOfGetProgramDTO
  //     } as HttpEvent<PageOfGetProgramDTO>)
  //   );
  
  //   // Trigger the fetchPrograms method
  //   component.fetchPrograms();
  
  //   // Use fakeAsync and tick to simulate the asynchronous nature of the subscribe callback
  //   tick();
  
  //   // Check if component.programs is correctly populated with the mockPageOfPrograms content
  //   expect(component.programs).toEqual(mockPageOfPrograms.content);
  // });
  
  
  

});
