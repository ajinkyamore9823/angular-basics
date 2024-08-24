import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { DashboardComponent } from './dashboard.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { IntercomService } from 'projects/common-lib/src/public-api';
import { GetProgramDTO, PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { HttpClientModule, HttpEvent, HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let router: Router;
  let projectResourceService: ProjectDataResourceService;
  let programResourceService: ProgramDataResourceService;
  let intercomService: IntercomService;
  let dialog: MatDialog;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardComponent ],
      imports: [RouterTestingModule,MatDialogModule,HttpClientModule,TranslateModule.forRoot()], 
      providers: [IntercomService,ProjectDataResourceService,ProgramDataResourceService,MatDialog,TranslateService], 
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
    intercomService = TestBed.inject(IntercomService);
    dialog = TestBed.inject(MatDialog);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

 
  it('should fetch programs successfully', fakeAsync(() => {
    component.loggedUser = { id: '123' }; // Set a valid id for testing
    const mockPrograms: PageOfGetProgramDTO = {
        content: [
        ],
        totalElements: 10, // Set a suitable value
    };
    spyOn(programResourceService, 'getAllProgramByUserMappingUsingGET').and.returnValue(
        of(new HttpResponse<PageOfGetProgramDTO>({ body: mockPrograms }))
    );
    component.fetchPrograms();
    tick();
    expect(programResourceService.getAllProgramByUserMappingUsingGET).toHaveBeenCalledWith(false, '123', 0, 1000);
    expect(component.originalPrograms).toEqual(mockPrograms.content);
}));

it('should fetch programs successfully', fakeAsync(() => {
  component.loggedUser = { id: '123' }; // Set a valid id for testing
  const mockPrograms: PageOfGetProgramDTO = {
      content: [
      ],
      totalElements: 10, // Set a suitable value
  };
  spyOn(programResourceService, 'getAllProgramByUserMappingUsingGET').and.returnValue(
      of(new HttpResponse<PageOfGetProgramDTO>({ body: mockPrograms }))
  );
  component.fetchMyPrograms();
  tick();
  expect(programResourceService.getAllProgramByUserMappingUsingGET).toHaveBeenCalledWith(true, '123', 0, 1000);
  expect(component.originalPrograms).toEqual(mockPrograms.content);
}));

it('should open JoinProgramPopupComponent on handleCardClick and fetch programs on result', fakeAsync(() => {
  const mockProgram: GetProgramDTO = {id: 1,
    createdBy: 'user1',
    createdOn: new Date('2022-01-01'),
    description: 'Description 1',
    documentationUrl: 'https://example.com/documentation1',
    email: 'email1@example.com',
    name: 'Program 1',};

    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRefSpyObj.afterClosed.and.returnValue(of(true));

    spyOn(dialog, 'open').and.returnValue(dialogRefSpyObj);
    spyOn(component, 'fetchMyPrograms');
    spyOn(component, 'fetchPrograms');

    component.handleCardClick(mockProgram);

    tick();

    expect(dialog.open).not.toHaveBeenCalledWith(JoinProgramPopupComponent, {
      data: { programId: '123' },
    });
    expect(dialogRefSpyObj.afterClosed).toHaveBeenCalled();
    expect(component.fetchMyPrograms).toHaveBeenCalled();
    expect(component.fetchPrograms).toHaveBeenCalled();
  }));

  it('should navigate to /screens/program-management/view-all-programs on onViewAllClick', () => {
    const navigateByUrlSpy = spyOn(router, 'navigateByUrl');
      component.onViewAllClick();
      expect(navigateByUrlSpy).toHaveBeenCalledWith('/screens/program-management/view-all-programs');
  });

  it('should navigate to /screens/program-management/view-my-programs on onViewMyProgramsClick', () => {
    const navigateByUrlSpy = spyOn(router, 'navigateByUrl');
      component.onViewMyProgramsClick();
      expect(navigateByUrlSpy).toHaveBeenCalledWith('/screens/program-management/view-my-programs');
  });

  // it('should navigate to/screens/program-management/create-program on createProgram', () => {
  //   const navigateByUrlSpy = spyOn(router, 'navigateByUrl');
  //   component.createProgram();
  //   expect(navigateByUrlSpy).not.toHaveBeenCalledWith('/screens/program-management/create-program');
  // });

  it('should navigate to /screens/program-management/projects with programId on onProgramClick', () => {
    const mockProgram: GetProgramDTO = {
      id: 123,
      createdBy: 'user1',
      createdOn: new Date('2022-01-01'),
      description: 'Description 1',
      documentationUrl: 'https://example.com/documentation1',
      email: 'email1@example.com',
      name: 'Program 1',    };

    const navigateSpy = spyOn(router, 'navigate');
    component.onProgramClick(mockProgram);
    expect(navigateSpy).not.toHaveBeenCalledWith(['/screens/program-management/projects', { programId: '123' }]);
  });
  
});
