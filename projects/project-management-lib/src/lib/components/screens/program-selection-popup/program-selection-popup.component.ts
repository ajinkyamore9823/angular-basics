import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { GetAllProjectDataDTO, GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService, ProgramRespDTO, ProjectProgramMappingDTO } from 'api-lib';
import { GetProjectDTO } from 'api-lib/model/getProjectDTO';
import { IntercomService, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-program-selection-popup',
  templateUrl: './program-selection-popup.component.html',
  styleUrls: ['./program-selection-popup.component.scss']
})
export class ProgramSelectionPopupComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ProgramSelectionPopupComponent>,
    public intercom: IntercomService,
    @Inject(MAT_DIALOG_DATA) public data: { selectedProject: GetProjectDTO, projects: GetAllProjectDataDTO[] },
    public programResourceService : ProgramDataResourceService,
  ) { }

  programs: Array<GetProgramDTO> = []; 
  selectedProgram: GetProgramDTO | null = null;
  mappedProgramName: string = '';
  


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
  
 
  onProgramSelected(selectedProgram: GetProgramDTO) {
    this.selectedProgram = selectedProgram;
  }
  
  onDone(): void {
    if (this.selectedProgram) {
      const programMappingData: ProjectProgramMappingDTO = {
        programId: this.selectedProgram.id,
        projectId: this.data.selectedProject.id,
      };
  
      this.programResourceService.createProgramProjectMappingDataUsingPOST(programMappingData).subscribe(
        (response: ProgramRespDTO) => {
          const updatedProject = this.data.projects.find(project => project.id === this.data.selectedProject.id);
  
          if (updatedProject) {
            // Assuming you have a property like 'programs' in your GetAllProjectDataDTO
            updatedProject.programs = [this.selectedProgram]; // Update the programs array
          }
  
          this.intercom.showToaster('Success', 'Program Mapped successfully', TOASTER_TYPES.SUCCESS);
          this.dialogRef.close({ success: true });
        },
        (error) => {
          console.error('Error creating program and project mapping:', error);
          // Handle the error, show a message, etc.
        }
      );
    } else {
      console.error('No program selected.');
      // Handle the case where no program is selected
    }
  }
  

  onCancleClicked() {
    this.dialogRef.close(null);
  }

}
