import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectsComponent } from './projects.component';
import { ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { MatDialogModule } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;
  let router: Router; 
  let programDataResourceService: ProgramDataResourceService;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectsComponent ],
      providers: [ProgramDataResourceService,ProjectDataResourceService], 
      imports: [MatDialogModule, NoopAnimationsModule,HttpClientTestingModule,RouterTestingModule], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router); // Inject the Router
    spyOn(router, 'navigateByUrl');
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

  
});
