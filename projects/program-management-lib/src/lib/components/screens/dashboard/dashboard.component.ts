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
  apiCompleted: boolean = false;
  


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
  
    this.programResourceService.getAllProgramUsingGET(0, this.totalPrograms).subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.totalPrograms = pageOfPrograms.totalElements;
  
        // Sort all programs by the 'createdOn' property in descending order
        const sortedPrograms = pageOfPrograms.content.sort((a, b) => {
          return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
        });
  
        // Take the top N programs to display
        this.programs = sortedPrograms.slice(0, pageSize);
  
        this.originalPrograms = pageOfPrograms.content;
      },
      (error) => {
        console.error('Error fetching programs:', error);
      }
    );
  }
  
  
  
  applySearch() {
    if (!this.searchQuery) {
      this.fetchPrograms();
      return;
    }
  
    const lowercaseQuery = this.searchQuery.toLowerCase();
  
    // Use the entire list of programs for searching
    this.programResourceService.getAllProgramUsingGET(0, /* Set a suitable large value for pageSize */)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.totalPrograms = pageOfPrograms.totalElements;
  
          // Sort all programs by the 'createdOn' property in descending order
          const sortedPrograms = pageOfPrograms.content.sort((a, b) => {
            return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
          });
  
          // Filter programs based on search query
          this.programs = sortedPrograms.filter(program =>
            program.name?.toLowerCase().includes(lowercaseQuery) ||
            program.description.toLowerCase().includes(lowercaseQuery)
          );
  
          // Check if there are no matching programs
          if (this.programs.length === 0) {
            console.warn('Result not found');
          }
  
          // Set the flag to true after the API call is complete
          this.apiCompleted = true;
        },
        (error) => {
          console.error('Error fetching programs:', error);
        }
      );
  }
  
  
  
  
  
  
  
  

  handleCardClick(programName: string) {
    this.router.navigateByUrl('/screens/program-management/projects');

  }

  onViewAllClick(){
    this.router.navigateByUrl('/screens/program-management/view-all-programs');
  }

  createProgram() {
    this.router.navigateByUrl('/screens/program-management/create-program');
  }
 
}

