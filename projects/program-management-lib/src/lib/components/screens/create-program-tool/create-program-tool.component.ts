import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { IntercomService, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-create-program-tool',
  templateUrl: './create-program-tool.component.html',
  styleUrls: ['./create-program-tool.component.scss']
})
export class CreateProgramToolComponent implements OnInit {

  @ViewChild('stepper') public myStepper: MatStepper;

  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  emulatorFile: any;
  uploadedFileName: any;
  
  contentOptions = {
    createBtn: 'Update',
    cancleBtn: 'Cancel',
    tab: 'New Tool',
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };

  constructor(
    public router: Router,
    public _formBuilder: FormBuilder,
    public intercom: IntercomService,
  ) {
    this.firstFormGroup = this._formBuilder.group({
      emulatorName: ['', Validators.required],
      emulatorVersion: ['', Validators.required],
      description: ['', Validators.required]
    });

    // this.secondFormGroup = this._formBuilder.group({
    //   version: ['', Validators.required],
    //   emulator_description: ['', Validators.required]
    // });
  }

  ngOnInit(): void {
  }

  saveProject() {
    if(this.myStepper.selectedIndex === 0) {
      this.basicInformationValidation();
    } else if(this.myStepper.selectedIndex ===1) {
      // this.emulatorValidation();
    } 
  }
  
  cancelClicked() {
    if (this.myStepper.selectedIndex === 1) {
      this.myStepper.previous();
    } else {
      this.router.navigate(['/screens/program-management/dashboard']);
    }
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  // selectionChange(event) {
  //   if(event.selectedIndex == 1) {
  //     this.contentOptions.createBtn = 'Update';
  //     this.contentOptions.cancleBtn = 'Back';
  //   } else {
  //     this.contentOptions.createBtn = 'Next';
  //     this.contentOptions.cancleBtn = 'Cancel';
  //   }
  // }

  basicInformationValidation() {
    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = '';
      if(!this.firstFormGroup.controls['emulatorName'].value) {
        invalidField = 'Emulator Name'
      } else if(!this.firstFormGroup.controls['emulatorVersion'].value) {
        invalidField = 'Emulator Version'
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = 'description'
      } 
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      this.myStepper.next();
    }
  }

  // emulatorValidation() {
  //   if(this.secondFormGroup.invalid || !this.uploadedFileName) {
  //     this.secondFormGroup.markAllAsTouched();
  //     let invalidField = '';
  //     if(!this.uploadedFileName) {
  //       invalidField = 'Emulator File';
  //     } else if(!this.secondFormGroup.controls['version'].value) {
  //       invalidField = 'version';
  //     } else if(!this.secondFormGroup.controls['package_description'].value) {
  //       invalidField = 'package description'
  //     }
  //     this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
  //     return;
  //   } else {
  //     this.createTool();
  //   }
  // }

  handleFileSelect(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.uploadedFileName = event.target.files[0].name;
      this.emulatorFile = event.target.files[0];
    }
  }

  createTool() {
    //popup
    this.router.navigate(['/screens/program-management/dashboard']);
  }
}
