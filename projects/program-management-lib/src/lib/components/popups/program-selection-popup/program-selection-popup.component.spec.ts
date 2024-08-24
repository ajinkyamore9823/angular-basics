import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgramSelectionPopupComponent } from './program-selection-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { GetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

class MockProgramDataResourceService {
  getAllProgramUsingGET(page: number) {
    return of({
      content: [], // Sample content
      totalPages: 1,
    });
  }}
class MockIntercomService {
}

describe('ProgramSelectionPopupComponent', () => {
  let component: ProgramSelectionPopupComponent;
  let fixture: ComponentFixture<ProgramSelectionPopupComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<ProgramSelectionPopupComponent>>;


  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj(['close']);
   
    await TestBed.configureTestingModule({
      declarations: [ProgramSelectionPopupComponent],
      imports: [TranslateModule.forRoot()],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: ProgramDataResourceService, useClass: MockProgramDataResourceService } , // Provide a mock or stub if needed
        { provide: IntercomService, useClass: MockIntercomService } , // Provide a mock or stub if needed
        TranslateService
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  
  it('should set selectedProgram when onProgramSelected is called', () => {
    const mockProgram: GetProgramDTO = { id: 1, 
        name: 'Program 1',
        createdBy: 'John Doe',
        createdOn: new Date(),
        description: 'Description of Program 1',
        documentationUrl: 'https://example.com/docs/program-1',
        email: 'john.doe@example.com', };

    component.onProgramSelected(mockProgram);
    expect(component.selectedProgram).toEqual(mockProgram);
  });
  
  it('should call dialogRef.close with null when onCancleClicked is called', () => {
    component.onCancleClicked();
    expect(mockDialogRef.close).toHaveBeenCalledWith(null);
  });
  it('should call onDone', () => {
    component.onDone();
    const mockProgram: GetProgramDTO = { id: 1, 
      name: 'Program 1',
      createdBy: 'John Doe',
      createdOn: new Date(),
      description: 'Description of Program 1',
      documentationUrl: 'https://example.com/docs/program-1',
      email: 'john.doe@example.com', };

  component.onProgramSelected(mockProgram);
  expect(component.selectedProgram).toEqual(mockProgram);

  });

});
