import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { GetAllProjectDataDTO, GetProgramDTO, PageOfGetProgramDTO, ProgramDataResourceService, ProgramRespDTO, ProjectProgramMappingDTO } from 'api-lib';
import { GetProjectDTO } from 'api-lib/model/getProjectDTO';
import { IntercomService, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-program-selection-popup',
  templateUrl: './program-selection-popup.component.html',
  styleUrls: ['./program-selection-popup.component.scss']
})
export class ProgramSelectionPopupComponent implements OnInit {

  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUCCESS';
  PROGRAM_MAPPING_UPDATED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_MAPPING_UPDATED';
  PROGRAM_MAPPED_SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_MAPPED_SUCCESS';

  constructor(
    public dialogRef: MatDialogRef<ProgramSelectionPopupComponent>,
    public intercom: IntercomService,
    @Inject(MAT_DIALOG_DATA) public data: { selectedProject: GetProjectDTO, projects: GetAllProjectDataDTO[], update: boolean },
    public programResourceService : ProgramDataResourceService,
    private translateService: TranslateService
  ) { }

  programs: Array<GetProgramDTO> = []; 
  selectedProgram: GetProgramDTO | null = null;
  mappedProgramName: string = '';
  loading = true;



  ngOnInit(): void {
    this.fetchPrograms();
  }

  fetchPrograms() {
    const fetchProgramsRecursively = (page = 0) => {
      this.programResourceService.getAllProgramUsingGET(page).subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.programs = this.programs.concat(pageOfPrograms.content);
  
          // Check if the current page is less than the total number of pages
          if (page < pageOfPrograms.totalPages - 1) {
            // Fetch the next page
            fetchProgramsRecursively(page + 1);
          } else {
            // Set loading to false when all programs are fetched
            this.loading = false;
          }
        },
        (error) => {
          console.error('Error fetching programs:', error);
          // Set loading to false in case of an error
          this.loading = false;
        }
      );
    };
  
    fetchProgramsRecursively();
  }
  
 
  onProgramSelected(selectedProgram: GetProgramDTO) {
    this.selectedProgram = selectedProgram;
  }
  
   /*
    // jscpd:ignore-start
 */
  onDone(): void {
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_program_mapping_updated = this.translateService.instant(this.PROGRAM_MAPPING_UPDATED);
    const updated_program_mapped_success= this.translateService.instant(this.PROGRAM_MAPPED_SUCCESS);

    if (this.selectedProgram) {
      if (this.data.update) {
        const programMappingData: ProjectProgramMappingDTO = {
          programId: this.selectedProgram.id,
          projectId: this.data.selectedProject.id,
        };

        this.programResourceService.updateProgramProjectMappingDataUsingPUT(programMappingData).subscribe(
          (response: any) => {
            const updatedProject = this.data.projects.find(project => project.id === this.data.selectedProject.id);

            if (updatedProject) {
              // Assuming you have a property like 'programs' in your GetAllProjectDataDTO
              updatedProject.programs = [this.selectedProgram]; // Update the programs array
            }

            this.intercom.showToaster(updated_success, updated_program_mapping_updated, TOASTER_TYPES.SUCCESS);
            this.dialogRef.close({ success: true });
          },
          (error) => {
            console.error('Error updating program and project mapping:', error);
            // Handle the error, show a message, etc.
          }
        );
      } else {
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

            this.intercom.showToaster(updated_success, updated_program_mapped_success, TOASTER_TYPES.SUCCESS);
            this.dialogRef.close({ success: true });
          },
          (error) => {
            console.error('Error creating program and project mapping:', error);
            // Handle the error, show a message, etc.
          }
        );
      }
    } else {
      console.error('No program selected.');
      // Handle the case where no program is selected
    }
  }
  /*
    // jscpd:ignore-end
  */

  

  onCancleClicked() {
    this.dialogRef.close(null);
  }

}
