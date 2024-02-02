import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService } from 'api-lib';

@Component({
  selector: 'lib-program-selection-popup',
  templateUrl: './program-selection-popup.component.html',
  styleUrls: ['./program-selection-popup.component.scss']
})
export class ProgramSelectionPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ProgramSelectionPopupComponent>,
    public programResourceService : ProgramDataResourceService,

  ) { }

  programs: Array<GetProgramDTO> = []; 


  ngOnInit(): void {
    this.fetchPrograms();
  }

  fetchPrograms() {
  
    this.programResourceService.getAllProgramUsingGET().subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.programs = pageOfPrograms.content;
      },
      (error) => {
        console.error('Error fetching programs:', error);
      }
    );
  }
  
  onDone() {
   
  }
  onCancleClicked() {
    this.dialogRef.close(null);
  }

}
