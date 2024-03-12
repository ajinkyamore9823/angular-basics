import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { ActivatedRoute, Router } from '@angular/router';
import { BinaryFileReqDTO, BinaryFileUploadRespDTO, ProgramDataResourceService, ProgramRespDTO, ProjectDataResourceService, RequestBodyToCreateDocument } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { catchError } from 'rxjs/operators';
import { UploadPopupComponent } from '../../popups/upload-popup/upload-popup.component';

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
    public programDataResourceService: ProgramDataResourceService,
    private route: ActivatedRoute,
  ) {

    this.route.queryParams
      .subscribe(params => {
        if (params) {
          this.data = { ...params };
        }
      });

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
  version:any;
  programName: any;
  data: any;
  documentFile: any;
  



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
      this.documentDetailsFormValidation();
  }

  cancelClicked() {
    const reqData = { programId: this.data.programId, programName: this.data.programName };
    this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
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
      this.uploadDocumentFile();
    }
  }

  handleFileSelect(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.uploadedFileName = event.target.files[0].name;
      this.documentFile = event.target.files[0];
    }
  }

  // saveNewDocument() {
  //   const successPopup = this.dialog.open(PopupComponent, {
  //     data: {
  //       title: "Confirm New Document Addition",
  //       description: 'Do you want to proceed with Document Addition ?',
  //       progressTitle: '',
  //       showLoading: false,
  //       showCompleted: false,
  //       showConfirm: true
  //     },
  //     disableClose: true
  //   });
  //   successPopup.afterClosed().subscribe((d) => {
  //     if (d?.data === "success") {
  //       this.documentName = this.firstFormGroup.controls['documentName'].value;
  //       // this.version = this.thirdFormGroup.controls['version'].value;
  //       this.uploadDocumentFile(this.file);
  //     } else {
  //     }
  //   });
  // }

  uploadDocumentFile() {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm New Program Tool Creation",
        description: 'Do you want to proceed with Tool Creation ?',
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
        this.version = this.firstFormGroup.controls['documentVersion'].value;
        const fileType: any = 'BINARY_FILE'
        const uploadReq = {
          blobPath: `${this.data.programName}-${this.documentName}-${this.version}`,
          fileType: fileType,
          filename: this.documentFile.name,
          signingAgent: 'CLIENT_SIGNED'
        };
        const successDialogRef = this.dialog.open(UploadPopupComponent, {
          data: {
            title: 'Success',
            fileName: this.documentFile.name,
            progressTitle: '',
            showLoading: false,
          },
        });
        this.projectDataResourceService.createFlUpldReqUsingGET(uploadReq.blobPath, uploadReq.filename, uploadReq.fileType).subscribe(
          (x: any) => {
            if (x.fileStorageUrl && x.uploadSecurityData) {
              const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
              const formData: FormData = new FormData();
              formData.append('file', this.documentFile);

              this.httpClient.put(url, this.documentFile, {
                headers: {
                  'x-ms-blob-type': 'BlockBlob',
                  'x-ms-version': '2021-02-12',
                  'Access-Control-Allow-Origin': '*'
                }
              }).subscribe(
                (data: any) => {
                  successDialogRef.close();
                  let uploadReq: RequestBodyToCreateDocument | any;
                  uploadReq = {
                    programId: this.data.programId,
                    documentUrl: x.fileStorageUrl,
                    fileSource: 'AZURE_BLOB_STORAGE',
                    fileType: "BINARY_FILE",
                    isActive: true,
                    size: this.documentFile.size,
                    name: this.firstFormGroup.controls['documentName'].value,
                    version: this.firstFormGroup.controls['documentVersion'].value,
                    description: this.firstFormGroup.controls['description'].value,
                    author: this.firstFormGroup.controls['author_name']
                  }
                  this.createDocument(uploadReq);
                },
                (error => {
                  this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
                })
              );
            } else if (x.status == 208) {
              this.intercom.showToaster('Failed to upload file', 'File is already present. Try some another file to upload.', TOASTER_TYPES.ERROR);
            } else {
              this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
            }
          },
          (error => {
            this.intercom.showToaster('Failed to create file upload request', 'There was an error creating a file upload request.', TOASTER_TYPES.ERROR);
          })
        );
      } else {
      }
    });

  }

  createDocument(uploadReq: any){
    console.log('Upload Request:', uploadReq);
    this.programDataResourceService.createDocumentDataUsingPOST(uploadReq).subscribe(
      (data: any) => {
        console.log('API Success Response:', data);
        const successDialogRef = this.dialog.open(UploadPopupComponent, {
          data: {
            title: 'Success',
            fileType: 'Document',
            progressTitle: '',
            showLoading: false,
          },
        });
  
        const reqData = { programId: this.data.programId, programName: this.data.programName };
        successDialogRef.close();
        this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
      }, (err) => {
        let title = 'Program Document Creation Failed';
        let desc = `Program Document Creation Failed due to "${err?.error?.detail}"`;
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      }
    );

  }
  

}
