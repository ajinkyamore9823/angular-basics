/*
    // jscpd:ignore-start
*/
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { LocalStorageService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
 /*
    // jscpd:ignore-end
  */

/*
    // jscpd:ignore-start
  */   
export class ViewAllComponent implements OnInit {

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
  showBackCard: boolean = false;
/*
    // jscpd:ignore-end
  */
 
  /*
     // jscpd:ignore-start
   */
  loggedUser: any;
  loadingDialogOpen: boolean = false;


  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.fetchPrograms();
  }
   /*
    // jscpd:ignore-end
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
      .getAllProgramByUserMappingUsingGET(false, userId, this.currentPage - 1, this.pageSize)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.totalPrograms = pageOfPrograms.totalElements;
          this.programs = pageOfPrograms.content;
          this.originalPrograms = pageOfPrograms.content;

          // Calculate the total number of pages dynamically
          this.PAGES = Math.ceil(this.totalPrograms / this.pageSize);
  
          // Check if the current page is the last page
          const isLastPage = this.currentPage === this.PAGES;
            
          // Set the visibility of the "Back" card based on the last page
          this.showBackCard =  this.programs.length > 0;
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
    // jscpd:ignore-start
  */
  applySearch() {
    if (!this.searchQuery) {
      this.fetchPrograms();
      return;
    }
  
    const lowercaseQuery = this.searchQuery.toLowerCase();
    const userId = this.loggedUser ? this.loggedUser.id : null;
  
    // Use the entire list of programs for searching
    this.programResourceService.getAllProgramByUserMappingUsingGET(false, userId, this.currentPage - 1, this.pageSize)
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
  /*
    // jscpd:ignore-end
  */
  
  handleCardClick(program: GetProgramDTO): void {
    const dialogRef = this.dialog.open(JoinProgramPopupComponent, {
      data: {
        programId: program.id,
      },
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
       
        dialogRef.close();
        this.fetchPrograms();
        this.router.navigateByUrl('/screens/program-management/view-my-programs');
      }
    });
  }
  
  handleBackCardClick(){
    this.router.navigateByUrl('/screens/program-management/dashboard');
  }

  onPageChange(selectedPage: number) {
    this.currentPage = selectedPage;
    this.fetchPrograms();
  }
  
}
