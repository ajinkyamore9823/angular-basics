import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { LocalStorageService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-view-my-programs',
  templateUrl: './view-my-programs.component.html',
  styleUrls: ['./view-my-programs.component.scss']
})
export class ViewMyProgramsComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: MatPaginator;


  constructor(
    public programResourceService : ProgramDataResourceService,
    private router: Router,
    private dialog: MatDialog,
    private localStorageService: LocalStorageService,
  ) { }

  searchQuery: string = '';
  totalPrograms: number;
  programs: Array<GetProgramDTO> = []; 
  originalPrograms: Array<GetProgramDTO> = [];
  apiCompleted: boolean = false;
  currentPage: number = 1;
  pageSize: number = 15;
  PAGES: number;
  PER_PAGE: number = 15;
  loggedUser: any;

 /*
     // jscpd:ignore-start
   */ 
  showBackCard: boolean = false;


  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.fetchPrograms();
  }
  /*
    // jscpd:ignore-end
  */


  /*
    // jscpd:ignore-start
  */
  fetchPrograms() {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.VIEW_PROGRAMS.LOADING',
        description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.VIEW_PROGRAMS.WAIT_WHILE_PROGRAM_FETCHED',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
    });
    const userId = this.loggedUser ? this.loggedUser.id : null;

    if (userId !== null) {
    this.programResourceService
      .getAllProgramByUserMappingUsingGET(true, userId, this.currentPage - 1, this.pageSize)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.totalPrograms = pageOfPrograms.totalElements;
          this.programs = pageOfPrograms.content;
          this.originalPrograms = pageOfPrograms.content;

          // Calculate the total number of pages dynamically
          this.PAGES = Math.ceil(this.totalPrograms / this.pageSize);
          const isLastPage = this.currentPage === this.PAGES;
          this.showBackCard = this.programs.length > 0;
          dialogRef.close(); 

        },
        (error) => {
          console.error('Error fetching programs:', error);
        }
      );
    } else {
      dialogRef.close();
    }
  }
  /*
    // jscpd:ignore-end
  */

  applySearch() {
    if (!this.searchQuery) {
      this.fetchPrograms();
      return;
    }
  
    const lowercaseQuery = this.searchQuery.toLowerCase();
    const userId = this.loggedUser ? this.loggedUser.id : null;

    // Use the entire list of programs for searching
    this.programResourceService.getAllProgramByUserMappingUsingGET(true, userId, this.currentPage - 1, this.pageSize)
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
  
  handleBackCardClick(){
    this.router.navigateByUrl('/screens/program-management/dashboard');
  }

  onPageChange(selectedPage: number) {
    this.currentPage = selectedPage;
    this.fetchPrograms();
  }
  
  handleCardClick(programId: number) {
    this.router.navigateByUrl(`/screens/program-management/projects`);
  }

  onProgramClick(program: GetProgramDTO) {
    // Assuming program has an 'id' property
    const reqData = {
      'programId': program.id,
      'programName': program.name
    };
    this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
  }
}
