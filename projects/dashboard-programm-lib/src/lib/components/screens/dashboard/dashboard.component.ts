import { Component, OnInit, Renderer2,Inject,InjectionToken, ViewChild  } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { GetProgramDTO } from 'api-lib/model/getProgramDTO';

@Component({
  selector: 'lib-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor(
    private router: Router,
    private intercom: IntercomService,
    private renderer: Renderer2,
   public projectResourceService : ProjectDataResourceService,
   public programResourceService : ProgramDataResourceService
   
  ) { }
  @ViewChild('dgnPagination') elPagination: any
  moment: any = moment_;
  breadHeight = 0;
  searchQuery: string = '';
  totalProjects: number;
  totalPrograms: number;
  programs: Array<GetProgramDTO> = []; 
  originalPrograms: Array<GetProgramDTO> = [];


  ngOnInit(): void {
    // this.intercom.setSelectedModule('binary-mgmt');
    // this.breadHeight = this.intercom.getPersist('breadHeight');
    this.fetchTotalProjects();
    this.fetchPrograms();

  }

  fetchTotalProjects() {
    this.projectResourceService.getAllProjectUsingGET().subscribe(
      (pageOfProjects: PageOfGetProjectDTO) => {
        this.totalProjects = pageOfProjects.numberOfElements;
        console.log("total projects",this.totalProjects);
      },
      (error) => {
        console.error('Error fetching total projects:', error);
      }
    );
  }

  fetchPrograms() {
    const pageSize = 4;  
  
    this.programResourceService.getAllProgramUsingGET(0, pageSize).subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.totalPrograms = pageOfPrograms.totalElements;
        this.programs = pageOfPrograms.content;
        this.originalPrograms = pageOfPrograms.content; 
      },
      (error) => {
        console.error('Error fetching programs:', error);
      }
    );
  }
  
  applySearch() {
    if (!this.searchQuery) {
      this.programs = [...this.originalPrograms]; // spread operator to create a new array
      return;
    }
    const lowercaseQuery = this.searchQuery.toLowerCase();
    this.programs = this.originalPrograms.filter(program =>
      program.name.toLowerCase().includes(lowercaseQuery) ||
      program.description.toLowerCase().includes(lowercaseQuery)
    );
  }
  
  

  handleCardClick(programName: string) {
    this.router.navigateByUrl('/screens/dashboard-programm/join');

  }

  onViewAllClick(){
    this.router.navigateByUrl('/screens/dashboard-programm/view');
  }

  createProject() {
    this.router.navigateByUrl('/screens/dashboard-programm/project-create');
  }
 
}

