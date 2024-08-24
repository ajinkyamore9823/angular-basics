import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { CreateProgramUserDTO, ProgramDataResourceService } from 'api-lib';
import { LocalStorageService } from 'common-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-join-program-popup',
  templateUrl: './join-program-popup.component.html',
  styleUrls: ['./join-program-popup.component.scss']
})
export class JoinProgramPopupComponent implements OnInit {

  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUCCESS';
  PROGRAM_MAPPED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_MAPPED';

  constructor(
    private router: Router,
    public programResourceService : ProgramDataResourceService,
    @Inject(MAT_DIALOG_DATA) public data: { programId: number; userId: number },
    private localStorageService: LocalStorageService,
    public dialogRef: MatDialogRef<JoinProgramPopupComponent>,
    public intercom: IntercomService,
    private translateService: TranslateService
  ) {
  }

  programIdFromComponent: number; // Declare programIdFromComponent
  userIdFromComponent: number; 
  loggedUser;
  selectedProgramId: number;


  ngOnInit(): void {
    this.programIdFromComponent = this.data.programId;
    this.userIdFromComponent = this.data.userId;
  
    // Set the selected program ID here
    this.selectedProgramId = this.data.programId;
  
    if (
      this.localStorageService.getItem('authTokens') !== null &&
      this.localStorageService.getItem('userData') !== null
    ) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
  }

  onCancleClicked(){
    // this.router.navigateByUrl('/screens/program-management/view-all-programs');
    this.dialogRef.close();
  }

  onConfirmClicked(): void {
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_program_mapped =  this.translateService.instant(this.PROGRAM_MAPPED);

    if (this.selectedProgramId !== undefined && this.selectedProgramId !== null){
      // If you have programId and userId available from your selection or service
      const userId = this.loggedUser?.id; // Retrieve user ID from loggedUser

      
  
      if (userId !== undefined && userId !== null) {
        const createProgramUserDTO: CreateProgramUserDTO = {
          programId: this.selectedProgramId, // Use the selected programId
          userId: userId,                     // Set the userId retrieved from local storage
        };
  
        this.programResourceService.createProgramUserMappingUsingPOST(createProgramUserDTO)
          .subscribe(
            (response) => {
            
              this.intercom.showToaster(updated_success, updated_program_mapped, TOASTER_TYPES.SUCCESS);
              this.dialogRef.close(response);

            },
            (error) => {
              // Handle error response
              console.error('Error creating program user mapping:', error);
            }
          );
      } else {
        console.error('User ID not available.');
        // Handle the case where user ID is not available
      }
    } else {
      console.error('Program ID not available.');
      // Handle the case where program ID is not available
    }
  }
  
}
