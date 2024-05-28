import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { CreateProgramDTO, ProgramDataResourceService } from 'api-lib';
@Component({
  selector: 'lib-create-program',
  templateUrl: './create-program.component.html',
  styleUrls: ['./create-program.component.scss']
})
export class CreateProgramComponent implements OnInit {

  @ViewChild('stepper')  myStepper: MatStepper;

  firstFormGroup: FormGroup;

  contentOptions = {
    createBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUBMIT',
    cancleBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CANCEL',
    tab: ['INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CREATE_PROGRAM'],
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };

  constructor(
    private router: Router,
    private _formBuilder: FormBuilder,
    private intercom: IntercomService,
    private dialog: MatDialog,
    public programDataResourceService: ProgramDataResourceService
  ) {
    this.firstFormGroup = this._formBuilder.group({
      programName: ['', [Validators.required, Validators.maxLength(30), Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      locals: ['', Validators.required]
    });
   }

  ngOnInit(): void {
  }

  saveProject() {
    if(this.myStepper.selectedIndex === 0) {
      this.programDetailsFormValidation();
    }
  }

  programDetailsFormValidation() {
    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = 'email';
      if(!this.firstFormGroup.controls['programName'].value) {
        invalidField = 'application name'
      } else if(!this.firstFormGroup.controls['email'].value) {
        invalidField = 'email'
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = 'description'
      } else if(!this.firstFormGroup.controls['locals'].value) {
        invalidField = 'locals'
      }
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      let requestJSON: CreateProgramDTO | any;
      requestJSON = {
        documentationUrl: this.firstFormGroup.controls['locals'].value,
        email: this.firstFormGroup.controls['email'].value,
        name: this.firstFormGroup.controls['programName'].value,
        description: this.firstFormGroup.controls['description'].value
      }
      this.saveProgram(requestJSON);
    }
  }

  saveProgram(requestJSON) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm New Program Creation",
        description: 'Do you want to proceed with Program Creation ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.programDataResourceService.createProgramDataUsingPOST(requestJSON).subscribe(
          (resp: any) => {
            let successMessage = resp.msg ? resp.msg : 'Program Created successfully. !';
            this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
            this.router.navigate(['/screens/program-management/programs']);
          }, (err) => {
            let title = 'Program creation failed';
            let desc = `Program creation failed due to "${err?.error?.detail}"`;
            if (err.status === 403) {
              title = "Access Denied"
              desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          }
        );
      } else {
      console.log("failure");
      }
    });
  }

  cancelClicked() {
    if(this.myStepper.selectedIndex === 1) {
      this.myStepper.previous();
    } else {
      this.router.navigate(['/screens/program-management/programs']);
    }
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  selectionChange(event) {
    if(event.selectedIndex === 0) {
      this.contentOptions.createBtn = 'Submit';
    } 
  }
}

