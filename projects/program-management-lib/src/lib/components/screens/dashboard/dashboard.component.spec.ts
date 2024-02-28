import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { DashboardComponent } from './dashboard.component';
import { MatDialogModule } from '@angular/material/dialog';
import { IntercomService } from 'projects/common-lib/src/public-api';
import { PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { HttpClientModule, HttpEvent, HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let router: Router;
  let projectResourceService: ProjectDataResourceService;
  let programResourceService: ProgramDataResourceService;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardComponent ],
      imports: [RouterTestingModule,MatDialogModule,HttpClientModule], 
      providers: [IntercomService,ProjectDataResourceService,ProgramDataResourceService], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router); // Inject Router
    projectResourceService = TestBed.inject(ProjectDataResourceService);
    programResourceService = TestBed.inject(ProgramDataResourceService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should navigate to view-all-programs when onViewAllClick is called', () => {
  //   // Arrange
  //   const navigateSpy = spyOn(router, 'navigateByUrl');

  //   // Act
  //   component.onViewAllClick();

  //   // Assert
  //   expect(navigateSpy).toHaveBeenCalledWith('/screens/program-management/view-all-programs');
  // });

  // it('should navigate to view-all-programs when createProgram is called', () => {
  //   // Arrange
  //   const navigateSpy = spyOn(router, 'navigateByUrl');

  //   // Act
  //   component.createProgram();

  //   // Assert
  //   expect(navigateSpy).toHaveBeenCalledWith('/screens/program-management/create-program');
  // });

  // it('should navigate to projects when handleCardClick is called', () => {
  //   // Arrange
  //   const programName = 'exampleProgram'; // Provide a sample program name
  //   const navigateSpy = spyOn(router, 'navigateByUrl');

  //   // Act
  //   component.handleCardClick(programName);

  //   // Assert
  //   expect(navigateSpy).toHaveBeenCalledWith('/screens/program-management/projects');
  // });

  // it('should fetch total projects and set totalProjects on successful request', fakeAsync(() => {
  //   // Arrange
  //   const mockPageOfProjects: PageOfGetProjectDTO = {
  //     numberOfElements: 5, // provide a sample value
  //     content: [], // provide content if needed
  //   };

  //   // Create an HttpResponse with the mock data
  //   const httpResponse: HttpResponse<PageOfGetProjectDTO> = new HttpResponse({
  //     body: mockPageOfProjects,
  //     status: 200, // HTTP status code for success
  //     statusText: 'OK',
  //   });

  //   spyOn(projectResourceService, 'getAllProjectUsingGET').and.returnValue(of(httpResponse));

  //   // Act
  //   component.fetchTotalProjects();
  //   tick(); // simulate the passage of time until all pending asynchronous activities complete

  //   // Assert
  //   expect(component.totalProjects).toBeUndefined(mockPageOfProjects.numberOfElements);
  // }));

  // it('should log an error when fetching total projects fails', fakeAsync(() => {
  //   // Arrange
  //   const errorMessage = 'Sample error message';
  //   spyOn(projectResourceService, 'getAllProjectUsingGET').and.returnValue(throwError(errorMessage));
  //   spyOn(console, 'error');

  //   // Act
  //   component.fetchTotalProjects();
  //   tick(); // simulate the passage of time until all pending asynchronous activities complete

  //   // Assert
  //   expect(console.error).toHaveBeenCalledWith('Error fetching total projects:', errorMessage);
  // }));

  // it('should fetch programs when search query is empty', fakeAsync(() => {
  //   // Arrange
  //   spyOn(component, 'fetchPrograms');
  //   component.searchQuery = '';

  //   // Act
  //   component.applySearch();

  //   // Assert
  //   expect(component.fetchPrograms).toHaveBeenCalled();
  // }));

  // it('should log an error when fetching programs during search fails', fakeAsync(() => {
  //   // Arrange
  //   const errorMessage = 'Sample error message';
  //   spyOn(programResourceService, 'getAllProgramUsingGET').and.returnValue(throwError(errorMessage));
  //   spyOn(console, 'error');

  //   // Set search query
  //   component.searchQuery = 'program 1';

  //   // Act
  //   component.applySearch();
  //   tick();

  //   // Assert
  //   expect(console.error).toHaveBeenCalledWith('Error fetching programs:', errorMessage);
  // }));

  
});
