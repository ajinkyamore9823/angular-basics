import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { BinaryFileReqDTO, BinaryFileUploadRespDTO, ProgramDataResourceService, ProgramRespDTO, ProjectDataResourceService, RequestBodyToCreateDocument } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { catchError } from 'rxjs/operators';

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
    private router: Router ,
    public projectDataResourceService: ProjectDataResourceService,
    public httpClient: HttpClient,
    public programDataResourceService: ProgramDataResourceService
  ) {
    this.firstFormGroup = this._formBuilder.group({
      documentName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      documentVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      author_name: ['', Validators.required],
    });

   
   }

  contentOptions = {
    createBtn: 'Upload',
    cancleBtn: 'Cancel',
    tab: ['New Document'],
    onCreateClicked: this.saveDocument.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  uploadedFileName:any = null;
  public file:any;
  documentName: any;
  documentVersion:any;
  programName: any;
  



  ngOnInit(): void {
    this.firstFormGroup = this._formBuilder.group({
      documentName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      documentVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      author_name: ['', Validators.required],
    });


    this.contentOptions = {
      createBtn: 'Upload',
      cancleBtn: 'Cancel',
      tab: ['New Document'],
      onCreateClicked: this.saveDocument.bind(this),
      onCancleClicked: this.cancelClicked.bind(this) 
    };
  }

  saveDocument() {
    if(this.myStepper.selectedIndex === 0) {
      this.documentDetailsFormValidation();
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
    if(event.selectedIndex === 0) {
      this.contentOptions.createBtn = 'Upload';
    } 
  }
  
  

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  documentDetailsFormValidation() {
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
    } else if(!this.uploadedFileName) {
      this.intercom.showToaster('Please fill missing details', `Please upload document file`, TOASTER_TYPES.ERROR);
      return;
    }else {
      this.saveNewDocument();
    }
  }

  saveNewDocument() {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm New Document Addition",
        description: 'Do you want to proceed with Document Addition ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.documentName = this.firstFormGroup.controls['documentName'].value;
        // this.version = this.thirdFormGroup.controls['version'].value;
        this.uploadDocumentFile(this.file);
      } else {
      }
    });
  }

  uploadDocumentFile(file: File) {
    // Assuming 'file' is the File object you want to upload

    const blobPath = `${this.programName}-${this.documentName}-${this.documentVersion}/`; // Replace with your actual blob path
    const fileName = file.name;
    const fileType = 'DOCUMENT_FILE'; // Replace with the actual file type

    // Call the file upload service method
    this.projectDataResourceService.createFlUpldReqUsingGET(blobPath, fileName, fileType)
      .pipe(
        catchError((error) => {
          // Handle errors here
          console.error('Error uploading file:', error);
          return [];
        })
      )
      .subscribe((response: BinaryFileUploadRespDTO) => {
        // Handle the successful response here
        console.log('File uploaded successfully:', response);

        
      });
  }

  

}
