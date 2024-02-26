import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { LocalStorageService, PopupComponent } from 'common-lib';

@Component({
  selector: 'lib-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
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
  loggedUser: any;
  loadingDialogOpen: boolean = false;


  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.fetchPrograms();
  }

  fetchPrograms() {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'Loading...',
        description: 'Please wait while program data is being fetched.',
        showLoading: true,
      },
    });
    const userId = this.loggedUser.id;
    console.log("userid",userId);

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
  
          // Log the received data for debugging
          console.log('Received data:', pageOfPrograms);
          
          // Set the visibility of the "Back" card based on the last page
          this.showBackCard = isLastPage && this.programs.length > 0;
          dialogRef.close(); 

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
  
  handleCardClick(program: GetProgramDTO): void {
    const dialogRef = this.dialog.open(JoinProgramPopupComponent, {
      data: {
        programId: program.id,
      },
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // Handle the result here, e.g., update UI or perform additional actions
        console.log('Confirmed program:', result);
  
        // You can close the dialog here if needed
        dialogRef.close();
        this.fetchPrograms();
        // this.router.navigateByUrl('/screens/program-management/dashboard');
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
