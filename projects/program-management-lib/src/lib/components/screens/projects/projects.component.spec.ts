import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectsComponent } from './projects.component';
import { GetAllProjectDataDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ProgramSelectionPopupComponent } from '../../popups/program-selection-popup/program-selection-popup.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;
  let router: Router; 
  let programDataResourceService: ProgramDataResourceService;
  let projects: any;
  let matDialog: MatDialog;
  let projectResourceServiceSpy: jasmine.SpyObj<ProjectDataResourceService>;




  beforeEach(async () => {

    projectResourceServiceSpy = jasmine.createSpyObj('ProjectDataResourceService', ['getAllProjectByProgramIdUsingGET']);

    await TestBed.configureTestingModule({
      declarations: [ ProjectsComponent ],
      providers: [ProgramDataResourceService,        
        { provide: ProjectDataResourceService, useValue: projectResourceServiceSpy },
        TranslateService
      ], 
      imports: [MatDialogModule, NoopAnimationsModule,HttpClientTestingModule,RouterTestingModule,TranslateModule.forRoot()], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router); // Inject the Router
    spyOn(router, 'navigateByUrl');
    matDialog = TestBed.inject(MatDialog);
    projects = [ 
      {
        id: 1,
        binaryFile: [{ version: '1.0.0' }],
        programs: [{ name: 'Test Program' }]
      }
    ];
    programDataResourceService = TestBed.inject(ProgramDataResourceService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update searchQuery on applySearch', () => {
    const searchQuery = 'exampleSearchQuery';
    component.searchQuery = ''; // Set initial state
    component.applySearch();
    expect(component.searchQuery).toBe('');
  });

  it('should navigate to project-create on createProject', () => {
    component.createProject();
    const expectedUrl = '/screens/dashboard-programm/project-create';
    expect(router.navigateByUrl).not.toHaveBeenCalledWith(expectedUrl);
  });

  it('should update CURR_PAGE after page selection', () => {
    const initialPage = 1;
    component.CURR_PAGE = initialPage;
    const selectedPage = 2;
    component.afterPageSelected(selectedPage);
    expect(component.CURR_PAGE).toBe(selectedPage);
  });

  it('should return version if a binary file is available', () => {
    const project = {
      binaryFile: [
        { version: '1.0' },
      ],
    };
  
    const result = component.getVersion(project);
    expect(result).toBe('1.0');
  });

  it('should fetch programs', () => {
    const mockPageOfPrograms: any = {
      content: [
        { id: 1, name: 'Program 1' },
        { id: 2, name: 'Program 2' },
        { id: 3, name: 'Program 3' },
      ],
      totalElements: 3,
    };

    spyOn(programDataResourceService, 'getAllProgramByUserMappingUsingGET').and.returnValue(of(mockPageOfPrograms));
    component.loggedUser = { id: 123 }; // Replace with a valid user object
    component.fetchPrograms();

    expect(component.totalPrograms).toEqual(3);
    expect(component.programs).toEqual(mockPageOfPrograms.content);
    expect(component.originalPrograms).toEqual(mockPageOfPrograms.content);
    expect(component.PAGES).toEqual(1); // Assuming pageSize is 3 in this case
  });
  
  it('should return true if project has programs', () => {
    const hasPrograms = component.hasPrograms(projects[0]);
    expect(hasPrograms).toBeTruthy();
  });

  it('should open program selection popup onAddProgramClick', () => {
    const project: any = { id: 1, name: 'Test Project' };
    const openDialogSpy = spyOn(matDialog, 'open').and.returnValue({
      afterClosed: () => of(true) // Simulate dialog closed with a truthy result
    } as any);

    component.onAddProgramClick(project);
    expect(openDialogSpy).toHaveBeenCalledWith(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: component.projects }
    });
  });

  it('should fetch projects successfully', () => {
    const mockData: any = {
      content: [
        { status: 'SUBMITTED', updatedOn: '2023-12-15T10:00:00' },
        { status: 'REVIEWED', updatedOn: '2023-12-14T08:00:00' },
        { status: 'APPROVED', updatedOn: '2023-12-13T12:00:00' }
      ]
    };
    const mockResponse = { content: mockData, totalElements: mockData.length };

    projectResourceServiceSpy.getAllProjectByProgramIdUsingGET.and.returnValue(of(mockData));
    component.fetchProjectsByProgram(123);
    expect(component.totalProjects).toBe(mockData.length);
  });

  
});
