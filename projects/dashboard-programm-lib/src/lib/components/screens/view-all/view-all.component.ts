import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';

@Component({
  selector: 'lib-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
export class ViewAllComponent implements OnInit {

  constructor(
    public programResourceService : ProgramDataResourceService,
    private router: Router,


  ) { }

  searchQuery: string = '';
  totalPrograms: number;
  programs: Array<GetProgramDTO> = []; 
  originalPrograms: Array<GetProgramDTO> = [];

  ngOnInit(): void {
    this.fetchPrograms();
  }

  fetchPrograms() {
  
    this.programResourceService.getAllProgramUsingGET().subscribe(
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

  calculateRowVcHeight(): number {
    // Assuming 5 cards in a row, adjust the calculation based on your needs
    const cardsPerRow = 5;
    const cardHeight = 120; // Adjust this based on the actual height of your cards
    const totalRows = Math.ceil(this.programs.length / cardsPerRow);
    const rowVcHeight = totalRows * cardHeight + (totalRows - 1) * 30; // Adjust the spacing between rows

    return rowVcHeight;
  }
}
