import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { CreateProgramDTO, ProgramDataResourceService } from 'api-lib';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-create-program',
  templateUrl: './create-program.component.html',
  styleUrls: ['./create-program.component.scss']
})
export class CreateProgramComponent implements OnInit {
/*
    // jscpd:ignore-start
  */
  PLEASE_FILL = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PLEASE_FILL';
  FILL_INFO_FOR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.FILL_INFO_FOR';
  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUCCESS';
  PROGRAM_CREATED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_CREATED';
  PROGRAM_FAILED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_FAILED';
  PROGRAM_FAILED_DESC = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.PROGRAM_FAILED_DESC';
  ACCESS_DENIED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.ACCESS_DENIED';
  DOSENT_HAVE_PERMISSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.DOSENT_HAVE_PERMISSION';
  EMAIL = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.EMAIL';
  APPLICATION_NAME = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.APPLICATION_NAME';
  DESCRIPTION_FORM = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.DESCRIPTION_FORM';
  LOCALS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.LOCALS';

  @ViewChild('stepper')  myStepper: MatStepper;

  firstFormGroup: UntypedFormGroup;

  contentOptions = {
    createBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUBMIT',
    cancleBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CANCEL',
    tab: ['INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CREATE_PROGRAM'],
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };

  constructor(
    private router: Router,
    private _formBuilder: UntypedFormBuilder,
    private intercom: IntercomService,
    private dialog: MatDialog,
    public programDataResourceService: ProgramDataResourceService,
    private translateService: TranslateService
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
    const updated_please_fill =  this.translateService.instant(this.PLEASE_FILL);
    const updated_fill_info_for =  this.translateService.instant(this.FILL_INFO_FOR);

    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = this.translateService.instant(this.EMAIL);
      if(!this.firstFormGroup.controls['programName'].value) {
        invalidField = this.translateService.instant(this.APPLICATION_NAME);
      } else if(!this.firstFormGroup.controls['email'].value) {
        invalidField =  this.translateService.instant(this.EMAIL);
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = this.translateService.instant(this.DESCRIPTION_FORM);
      } else if(!this.firstFormGroup.controls['locals'].value) {
        invalidField = this.translateService.instant(this.LOCALS);
      }
      this.intercom.showToaster(updated_please_fill, `${updated_fill_info_for} ${invalidField}`, TOASTER_TYPES.ERROR);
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
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_program_created =  this.translateService.instant(this.PROGRAM_CREATED);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CONFIRM_PROGRAM_CREATION",
        description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.DO_U_WANT_PROCEED',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.programDataResourceService.createProgramDataUsingPOST(requestJSON).subscribe(
          (resp: any) => {
            let successMessage = resp.msg ? resp.msg : updated_program_created;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
            this.router.navigate(['/screens/program-management/programs']);
          }, (err) => {
            let errorDetail = err?.error?.detail||'undefined';
            let title = this.translateService.instant(this.PROGRAM_FAILED);
            let desc = this.translateService.instant(this.PROGRAM_FAILED_DESC, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
              desc = this.translateService.instant(this.DOSENT_HAVE_PERMISSION);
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
/*
    // jscpd:ignore-end
  */
