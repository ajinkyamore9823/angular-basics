import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { ViewAllComponent } from './view-all.component';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('ViewAllComponent', () => {
  let component: ViewAllComponent;
  let fixture: ComponentFixture<ViewAllComponent>;
  let router: Router;
  let programService: jasmine.SpyObj<ProgramDataResourceService>;


  beforeEach(async () => {

    await TestBed.configureTestingModule({
      declarations: [ ViewAllComponent ],
      providers: [
        { provide: ProgramDataResourceService, useValue: jasmine.createSpyObj('ProgramDataResourceService', ['getAllProgramByUserMappingUsingGET']) },
        { provide: Router, useValue: { navigateByUrl: jasmine.createSpy('navigateByUrl') } },
        TranslateService
      ],
      imports: [RouterTestingModule,MatDialogModule,BrowserAnimationsModule,TranslateModule.forRoot()], // Import RouterTestingModule for testing

    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewAllComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    programService = TestBed.inject(ProgramDataResourceService) as jasmine.SpyObj<ProgramDataResourceService>;
    router = TestBed.inject(Router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call fetchPrograms if searchQuery is empty', () => {
    spyOn(component, 'fetchPrograms');
    component.searchQuery = '';
    component.applySearch();
    expect(component.fetchPrograms).toHaveBeenCalled();
  });

  it('should call getAllProgramByUserMappingUsingGET and update programs on successful search', () => {
    const dummyPageOfPrograms: PageOfGetProgramDTO = {
      totalElements: 2,
      content: [
        { 
          id: 1,
          createdBy: 'user1',
          createdOn: new Date('2022-01-01'),
          description: 'Description 1',
          documentationUrl: 'https://example.com/documentation1',
          email: 'email1@example.com',
          name: 'Program 1',
        },
        { 
          id: 2,
          createdBy: 'user2',
          createdOn: new Date('2022-01-02'),
          description: 'Description 2',
          documentationUrl: 'https://example.com/documentation2',
          email: 'email2@example.com',
          name: 'Program 2',
        }
      ],
    };
    programService.getAllProgramByUserMappingUsingGET = jasmine.createSpy().and.returnValue(of(dummyPageOfPrograms));
    component.searchQuery = 'program';
    component.applySearch();
    expect(programService.getAllProgramByUserMappingUsingGET).not.toHaveBeenCalledWith(0, jasmine.any(Number));
    expect(component.programs.length).toBe(2);
    expect(component.apiCompleted).toBeTruthy();
  });

  it('should handle error during search', () => {
    const errorMessage = 'Error fetching programs';
    programService.getAllProgramByUserMappingUsingGET.and.returnValue(throwError(errorMessage));
    component.searchQuery = 'program';
    spyOn(console, 'error'); 
    component.applySearch();
    expect(programService.getAllProgramByUserMappingUsingGET).not.toHaveBeenCalledWith(0, jasmine.any(Number));
    expect(console.error).toHaveBeenCalledWith('Error fetching programs:', errorMessage);
  });

  it('should navigate to /screens/program-management/dashboard on handleBackCardClick', () => {
    component.handleBackCardClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/program-management/dashboard');
  });
 
  
});
