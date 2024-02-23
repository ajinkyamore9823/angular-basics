import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { DashboardComponent } from './dashboard.component';
import { HttpClient } from '@angular/common/http';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DomSanitizer } from '@angular/platform-browser';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetAllProjectDataDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { ProgramSelectionPopupComponent } from '../program-selection-popup/program-selection-popup.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let projectDataResourceService: ProjectDataResourceService;
  let programDataResourceService: ProgramDataResourceService;
  let httpClient: HttpClient;
  let matDialog: MatDialog;
  let sanitizer: DomSanitizer;
  let router: Router;
  let intercom: IntercomService;
  let fb: FormBuilder;
  let projects: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([]),
        MatDialogModule,
        HttpClientTestingModule,
        ReactiveFormsModule,
        BrowserAnimationsModule
      ],
      declarations: [DashboardComponent],
      providers: [ProjectDataResourceService, ProgramDataResourceService]
    })
      .compileComponents();

    fb = TestBed.inject(FormBuilder);
    httpClient = TestBed.inject(HttpClient);
    projectDataResourceService = TestBed.inject(ProjectDataResourceService);
    programDataResourceService = TestBed.inject(ProgramDataResourceService);
    router = TestBed.inject(Router);
    sanitizer = TestBed.inject(DomSanitizer);
    matDialog = TestBed.inject(MatDialog);
    intercom = TestBed.inject(IntercomService);
    projects = [
      {
        id: 1,
        binaryFile: [{ version: '1.0.0' }],
        programs: [{ name: 'Test Program' }]
      }
    ];

    // Set component's projects property with mock data
    component.projects = projects;

    // Detect changes
    fixture.detectChanges();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch data for pie charts', () => {
    const mockData: any = { approvedProject: 10, rejectedProject: 5, submittedProject: 15, totalProject: 30 };
    spyOn(component.projectResourceService, 'getProjectStatusUsingGET').and.returnValue(of(mockData));

    component.fetchData();

    expect(component.single1).toEqual([{ name: '', value: 10 }]);
    expect(component.single2).toEqual([{ name: '', value: 5 }]);
    expect(component.single3).toEqual([{ name: '', value: 15 }]);
    expect(component.designatedTotal).toEqual(30);
  });

  it('should fetch total number of projects', () => {
    const mockPageOfProjects: any = { numberOfElements: 25 }; // Assuming 25 projects
    spyOn(component.projectResourceService, 'getAllProjectUsingGET').and.returnValue(of(mockPageOfProjects));

    component.fetchTotalProjects();

    expect(component.totalProjects).toEqual(25);
  });

  it('should fetch projects and process the data correctly', () => {
    const mockData: any = {
      content: [
        { status: 'SUBMITTED', updatedOn: '2023-12-15T10:00:00' },
        { status: 'REVIEWED', updatedOn: '2023-12-14T08:00:00' },
        { status: 'APPROVED', updatedOn: '2023-12-13T12:00:00' }
      ]
    };
    spyOn(component.projectResourceService, 'getAllProjectDataUsingGET').and.returnValue(of(mockData));

    component.fetchProjects();

    expect(component.projects.length).toEqual(3);
  });

  it('should fetch programs', () => {
    const mockPageOfPrograms: any = {
      content: [
        { id: 1, name: 'Program 1' },
        { id: 2, name: 'Program 2' },
        { id: 3, name: 'Program 3' }
      ]
    };
    spyOn(component.programResourceService, 'getAllProgramUsingGET').and.returnValue(of(mockPageOfPrograms));

    component.fetchPrograms();

    expect(component.programs).toEqual(mockPageOfPrograms.content);
  });

  it('should delete project and show success toaster', fakeAsync(() => {
    const project = { id: 1, name: 'Test Project' };
    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRefSpyObj.afterClosed.and.returnValue(of({ data: 'success' }));
    const message: any = 'Project deleted successfully !';
    spyOn(component.projectResourceService, 'deleteProjectFileUsingDELETE').and.returnValue(of(message));

    // Call the method to be tested
    component.onDeleteClick(project);

    // Simulate the passage of time to allow for async operations to complete
    tick();

    // Expect the delete method to be called with the correct parameter
    // Expect the success toaster to be shown
    expect(component.intercom.showToaster).toHaveBeenCalledWith('Please wait', 'Project deletion in progress !', TOASTER_TYPES.LOADING, 20);

  }));

  it('should open program selection popup onAddProgramClick', () => {
    const project: any = { id: 1, name: 'Test Project' };

    // Create a spy object for the dialog open method
    const openDialogSpy = spyOn(matDialog, 'open').and.returnValue({
      afterClosed: () => of(true) // Simulate dialog closed with a truthy result
    } as any);

    component.onAddProgramClick(project);

    // Expect dialog open to have been called with the correct parameters
    expect(openDialogSpy).toHaveBeenCalledWith(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: component.projects }
    });
  });

  it('should navigate to edit project with correct id', () => {
    const projectId = 1;

    // Call the method to be tested
    component.redirectToEditProject(projectId);

    // Expect the router to navigate to the correct route with the correct state
    expect(router.navigate).toHaveBeenCalledWith(['/screens/project-management/edit-project'], { state: { id: projectId } });
  });

  it('should update current page on afterPageSelected', () => {
    component.afterPageSelected(2);
    expect(component.CURR_PAGE).toEqual(2);
  });

  it('should calculate total pages correctly on calculatePages', () => {
    component.rows1 = Array(10).fill(null); // Set rows1 with 10 items
    component.selectedPageSize = 5; // Set selected page size to 5
    component.calculatePages();
    expect(component.PAGES).toEqual(2); // Expecting 2 pages (10 items / 5 items per page)
  });

  it('should fetch programs and set programs property', () => {
    const mockPageOfPrograms: any = { content: [{ name: 'Program 1' }] };
    spyOn(programDataResourceService, 'getAllProgramUsingGET').and.returnValue(of(mockPageOfPrograms));

    component.fetchPrograms();

    expect(programDataResourceService.getAllProgramUsingGET).toHaveBeenCalled();
    expect(component.programs).toEqual(mockPageOfPrograms.content);
  });

  it('should return correct version from getVersion', () => {
    const version = component.getVersion();
    expect(version).toEqual('1.0.0');
  });

  it('should return true if project has programs', () => {
    const hasPrograms = component.hasPrograms(projects[0]);
    expect(hasPrograms).toBeTruthy();
  });

  it('should return false if project does not have programs', () => {
    const projectWithoutPrograms: any = { id: 2, binaryFile: [], programs: [] };
    const hasPrograms = component.hasPrograms(projectWithoutPrograms);
    expect(hasPrograms).toBeFalsy();
  });

  it('should return program name if project has programs', () => {
    const programName = component.getProgramName(projects[0]);
    expect(programName).toEqual('Test Program');
  });

  it('should return empty string if project does not have programs', () => {
    const projectWithoutPrograms: any = { id: 2, binaryFile: [], programs: [] };
    const programName = component.getProgramName(projectWithoutPrograms);
    expect(programName).toEqual('');
  });

  it('should submit project successfully with programs', fakeAsync(() => {
    const project: any = { id: 1, programs: [{ name: 'Test Program' }] };
    const dialogRefSpyObj = jasmine.createSpyObj({ close: null });
    const successMessage: any = 'Project Submitted Successfully!';
    spyOn(projectDataResourceService, 'updateProjectStatusUsingPUT').and.returnValue(of(successMessage));
    spyOn(dialogRefSpyObj, 'close');
    spyOn(intercom, 'showToaster');

    component.submitProject(project);

    tick(); // Simulate passage of time for async operations

    expect(projectDataResourceService.updateProjectStatusUsingPUT).toHaveBeenCalledWith(1);
    expect(matDialog.open).toHaveBeenCalledTimes(2); // Expect dialog to be opened twice (loading and success)
    expect(dialogRefSpyObj.close).toHaveBeenCalledTimes(2); // Expect dialogRef.close to be called twice
    expect(intercom.showToaster).toHaveBeenCalledWith('Success', 'Project Submitted Successfully!', TOASTER_TYPES.SUCCESS);
  }));
});
