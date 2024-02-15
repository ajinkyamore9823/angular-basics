import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { JoinProgramPopupComponent } from '../../popups/join-program-popup/join-program-popup.component';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'lib-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
export class ViewAllComponent implements OnInit {

  constructor(
    public programResourceService : ProgramDataResourceService,
    private router: Router,
    private dialog: MatDialog

  ) { }

  searchQuery: string = '';
  totalPrograms: number;
  programs: Array<GetProgramDTO> = []; 
  originalPrograms: Array<GetProgramDTO> = [];
  currentPage: number = 1; // Current page number
  pageSize: number = 10; // Number of programs to display per page
  PAGES: number = 1; // Total number of pages
  PER_PAGE: number = 10;// Number of pages to display in the pagination component

  ngOnInit(): void {
    this.fetchPrograms();
  }

  fetchPrograms() {
    this.programResourceService
      .getAllProgramUsingGET(this.currentPage, this.pageSize)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.totalPrograms = pageOfPrograms.totalElements;
          this.programs = pageOfPrograms.content;
          this.originalPrograms = pageOfPrograms.content;
          this.PAGES = Math.ceil(this.totalPrograms / this.pageSize);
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
    const successDialogRef = this.dialog.open(JoinProgramPopupComponent, {
      data: {
        
      },
    });

    setTimeout(() => {
      successDialogRef.close();
    }, 2000); 
  }

  onPageChange(selectedPage: number) {
    this.currentPage = selectedPage;
    this.fetchPrograms();
  }
  
}
