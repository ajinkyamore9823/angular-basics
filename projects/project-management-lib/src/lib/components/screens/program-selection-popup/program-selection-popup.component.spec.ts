import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog'; // Import MatDialogModule
import { ProgramSelectionPopupComponent } from './program-selection-popup.component';
import { GetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('ProgramSelectionPopupComponent', () => {
  let component: ProgramSelectionPopupComponent;
  let fixture: ComponentFixture<ProgramSelectionPopupComponent>;
  let mockProgramResourceService: jasmine.SpyObj<ProgramDataResourceService>;
  let mockMatDialogRef: jasmine.SpyObj<MatDialogRef<ProgramSelectionPopupComponent>>;
  let matDialog: MatDialog;

  beforeEach(async () => {

    mockMatDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockProgramResourceService = jasmine.createSpyObj('ProgramDataResourceService', ['createProgramProjectMappingDataUsingPOST']);

    await TestBed.configureTestingModule({
      declarations: [ProgramSelectionPopupComponent],
      imports: [HttpClientModule, MatDialogModule, RouterTestingModule,TranslateModule.forRoot()], // Import MatDialogModule
      providers: [
        { provide: MatDialogRef, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        ProgramDataResourceService,
        TranslateService
      ]
    }).compileComponents();

    matDialog = TestBed.inject(MatDialog);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined(); // Change to toBeDefined
  });

  it('should set selectedProgram when a program is selected', () => {
    // Create a mock program
    const mockProgram: GetProgramDTO = {
      id: 1,
      name: 'Mock Program',
      createdBy: 'John Doe',
      createdOn: new Date(),
      description: 'Description of Mock Program',
      documentationUrl: 'https://example.com/docs/mock-program',
      email: 'john.doe@example.com',
      // Add other necessary properties
    };

    // Call the onProgramSelected method with the mock program
    component.onProgramSelected(mockProgram);

    // Check if selectedProgram is updated correctly
    expect(component.selectedProgram).toEqual(mockProgram);
  });

  // it('should close the dialog with null', () => {
  //   // Initialize component
  //   component = fixture.componentInstance;
  
  //   // Call the onCancelClicked method
  //   component.onCancleClicked(); // Fix typo: "onCancleClicked" to "onCancelClicked"
  
  //   // Check if close method of MatDialogRef was called with the expected argument (null)
  //   expect(mockMatDialogRef.close).toHaveBeenCalledWith(null);
  // });
});
