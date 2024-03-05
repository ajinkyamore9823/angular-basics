import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-new-program-documentation',
  templateUrl: './new-program-documentation.component.html',
  styleUrls: ['./new-program-documentation.component.scss']
})
export class NewProgramDocumentationComponent implements OnInit {

  @ViewChild('stepper') public myStepper: MatStepper;

  constructor(
    public intercom: IntercomService,
    public dialog: MatDialog,
    private _formBuilder: FormBuilder ,
    private router: Router 
  ) {
    this.firstFormGroup = this._formBuilder.group({
      documentName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      documentVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      author_name: ['', Validators.required],
    });

    this.secondFormGroup = this._formBuilder.group({
      version: ['', Validators.required],
      package_description: ['', Validators.required]
    });
   }

  contentOptions = {
    createBtn: 'Next',
    cancleBtn: 'Cancel',
    tab: ['New Document'],
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  uploadedFileName:any = null;
  public file:any;
  



  ngOnInit(): void {
    this.firstFormGroup = this._formBuilder.group({
      documentName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      documentVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      author_name: ['', Validators.required],
    });

    this.secondFormGroup = this._formBuilder.group({
      version: ['', Validators.required],
      package_description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]]
    });

    this.contentOptions = {
      createBtn: 'Next',
      cancleBtn: 'Cancel',
      tab: ['New Document'],
      onCreateClicked: this.saveProject.bind(this),
      onCancleClicked: this.cancelClicked.bind(this) 
    };
  }

  saveProject() {
    if(this.myStepper.selectedIndex === 0) {
      this.projectDetailsFormValidation();
    } else if(this.myStepper.selectedIndex ===1) {
      // this.projectMediavalidation();
    }
  }

  cancelClicked() {
    if (this.myStepper.selectedIndex === 0) {
      this.router.navigate(['/screens/program-management/dashboard']);
    } else if (this.myStepper.selectedIndex === 1) {
      this.myStepper.selectedIndex = 0;
    }
  }

  selectionChange(event) {
    const selectedIndex = event.selectedIndex;
  
    if (selectedIndex === 0) {
      this.contentOptions.createBtn = 'Next';
      this.contentOptions.cancleBtn = 'Cancel';
    } else if (selectedIndex === 1) {
      this.contentOptions.createBtn = 'Upload';
      this.contentOptions.cancleBtn = 'Cancel';
    }
  }
  
  

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  projectDetailsFormValidation() {
    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = 'support email';
      if(!this.firstFormGroup.controls['documentName'].value) {
        invalidField = 'document name'
      } else if(!this.firstFormGroup.controls['documentVersion'].value) {
        invalidField = 'document version'
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = 'description'
      } else if(!this.firstFormGroup.controls['author_name'].value) {
        invalidField = 'author '
      }
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      this.myStepper.next();
    }
  }
}
