import { Component, OnInit, Renderer2,Inject,InjectionToken, ViewChild  } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { GetProgramDTO } from 'api-lib/model/getProgramDTO';
import { LocalStorageService } from 'common-lib';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { MatDialog } from '@angular/material/dialog';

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
   public programResourceService : ProgramDataResourceService,
   private localStorageService: LocalStorageService,
   private dialog: MatDialog


  ) { }
  @ViewChild('dgnPagination') elPagination: any
  moment: any = moment_;
  breadHeight = 0;
  searchQuery: string = '';
  totalProjects: number;
  totalPrograms: number;
  totalMyPrograms: number;
  totalJoinPrograms: number;
  programs: Array<GetProgramDTO> = []; 
  originalPrograms: Array<GetProgramDTO> = [];
  apiCompleted: boolean = false;
  loggedUser;
  myPrograms: Array<GetProgramDTO> = [];
  showViewAllButton: boolean = true;



  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.fetchTotalPrograms();
    this.fetchPrograms();
    this.fetchMyPrograms();
  }

  fetchTotalPrograms() {
    this.programResourceService.getAllProgramUsingGET(0, this.totalPrograms).subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.totalPrograms = pageOfPrograms.totalElements;
      },
      (error) => {
        console.error('Error fetching programs:', error);
      }
    );
  }

  fetchPrograms() {
    if (!this.loggedUser || !this.loggedUser.id) {
      return;
  }
    const userId = this.loggedUser.id;
    const page = 0;
    const size = 1000; 
  
    this.programResourceService
    .getAllProgramByUserMappingUsingGET(false, userId, page, size)
    .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
            if (pageOfPrograms.content) {
                this.programs = pageOfPrograms.content.sort((a, b) => {
                    return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
                });
                this.totalJoinPrograms = pageOfPrograms.content.length;
                this.programs = this.programs.slice(0, 4);
                this.originalPrograms = pageOfPrograms.content;
            } else {
                console.warn('Content is undefined in the response:', pageOfPrograms);
            }
        },
        (error) => {
            console.error('Error fetching programs:', error);
        }
    );
      }
  
  fetchMyPrograms() {
    if (!this.loggedUser || !this.loggedUser.id) {
      return;
  }
    const userId = this.loggedUser.id;
    const page = 0;
    const size = 1000;
  
    this.programResourceService
      .getAllProgramByUserMappingUsingGET(true, userId, page, size)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          if (pageOfPrograms.content) {
          this.myPrograms = pageOfPrograms.content.sort((a, b) => {
            return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
          });
  
          // Take only the top 4 programs
          this.totalMyPrograms = pageOfPrograms.content.length;
          this.myPrograms = this.myPrograms.slice(0, 4);
          this.originalPrograms = pageOfPrograms.content;
  
          if (this.myPrograms.length === 0) {
            console.warn('Result not found');
          }
  
          // Set the flag to true after the API call is complete
          this.apiCompleted = true;
  
          // Check if the VIEW ALL button should be shown
          this.showViewAllButton = this.myPrograms.length > 4;
        }
        else {
          console.warn('Content is undefined in the response:', pageOfPrograms);
      }
  },
        (error) => {
          console.error('Error fetching my programs:', error);
        }
      );
  }
  
  
  
  // applySearch() {
  //   if (!this.searchQuery) {
  //     this.fetchPrograms();
  //     return;
  //   }
  
  //   const lowercaseQuery = this.searchQuery.toLowerCase();
  
  //   // Use the entire list of programs for searching
  //   this.programResourceService.getAllProgramUsingGET(0, /* Set a suitable large value for pageSize */)
  //     .subscribe(
  //       (pageOfPrograms: PageOfGetProgramDTO) => {
  //         this.totalPrograms = pageOfPrograms.totalElements;
  
  //         // Sort all programs by the 'createdOn' property in descending order
  //         const sortedPrograms = pageOfPrograms.content.sort((a, b) => {
  //           return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
  //         });
  
  //         // Filter programs based on search query
  //         this.programs = sortedPrograms.filter(program =>
  //           program.name?.toLowerCase().includes(lowercaseQuery) ||
  //           program.description.toLowerCase().includes(lowercaseQuery)
  //         );
  
  //         // Check if there are no matching programs
  //         if (this.programs.length === 0) {
  //           console.warn('Result not found');
  //         }
  
  //         // Set the flag to true after the API call is complete
  //         this.apiCompleted = true;
  //       },
  //       (error) => {
  //         console.error('Error fetching programs:', error);
  //       }
  //     );
  // }
  

/*
     // jscpd:ignore-start
   */
  handleCardClick(program: GetProgramDTO): void {
    const dialogRef = this.dialog.open(JoinProgramPopupComponent, {
      data: {
        programId: program.id,
      },
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // to get updated my programs
        this.fetchMyPrograms();
        this.fetchPrograms();
      }
    });
  }
  /*
    // jscpd:ignore-end
  */
  

  onViewAllClick(){
    this.router.navigateByUrl('/screens/program-management/view-all-programs');
  }

  onViewMyProgramsClick(){
    this.router.navigateByUrl('/screens/program-management/view-my-programs');
  }

  createProgram() {
    this.router.navigateByUrl('/screens/program-management/create-program');
  }

  onProgramClick(program: GetProgramDTO) {
    const reqData = {
      'programId': program.id,
      'programName': program.name
    };
    this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
  }
 
}

