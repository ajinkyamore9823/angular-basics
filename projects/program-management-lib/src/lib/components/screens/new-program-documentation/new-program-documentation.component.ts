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
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-new-program-documentation',
  templateUrl: './new-program-documentation.component.html',
  styleUrls: ['./new-program-documentation.component.scss']
})
export class NewProgramDocumentationComponent implements OnInit {
/*
    // jscpd:ignore-start
  */
  PLEASE_FILL_DETAILS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_DETAILS';
  PLEASE_FILL_INFO_FOR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.PLEASE_FILL_INFO_FOR';
  UPLOAD_DOC_FILE = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.UPLOAD_DOC_FILE';
  FAILED_TO_UPLOAD_FILE = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.FAILED_TO_UPLOAD_FILE';
  NOT_POSSIBLE_TO_UPLOAD = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.NOT_POSSIBLE_TO_UPLOAD';
  FILE_PRESENT = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.FILE_PRESENT';
  FAILED_FILE_UPLOAD = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.FAILED_FILE_UPLOAD';
  THERE_WAS_ERROR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.THERE_WAS_ERROR';
  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.SUCCESS';
  DOCUMENT_CREATED_SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_CREATED_SUCCESS';
  DOCUMENT_CREATION_FAILED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_CREATION_FAILED';
  DOC_CREATION_FAILED_DUE_TO = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOC_CREATION_FAILED_DUE_TO';
  ACCESS_DENIED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.NOT_HAVE_PERMISSION';
  SUPPORT_EMAIL = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.SUPPORT_EMAIL';
  DOCUMENT_NAME = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_NAME';
  DOCUMENT_VERSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DOCUMENT_VERSION';
  DESCRIPTION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.DESCRIPTION';
  AUTHOR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.AUTHOR';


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
    private translateService: TranslateService
  ) {

    this.route.queryParams
      .subscribe(params => {
        if (params) {
          this.data = { ...params };
        }
      });

       /*
    // jscpd:ignore-start
 */
    this.firstFormGroup = this._formBuilder.group({
      documentName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      documentVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      author_name: ['', Validators.required],
    });

   
   }
   /*
    // jscpd:ignore-end
  */

  contentOptions = {
    createBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.UPLOAD',
    cancleBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.CANCEL',
    tab: ['INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.NEW_DOCUMENT'],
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
    const updated_please_fill_details = this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please_fill_info_for = this.translateService.instant(this.PLEASE_FILL_INFO_FOR);
    const updated_upload_doc_file = this.translateService.instant(this.UPLOAD_DOC_FILE);

    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = this.translateService.instant(this.SUPPORT_EMAIL);
      if(!this.firstFormGroup.controls['documentName'].value) {
        invalidField = this.translateService.instant(this.DOCUMENT_NAME);
      } else if(!this.firstFormGroup.controls['documentVersion'].value) {
        invalidField = this.translateService.instant(this.DOCUMENT_VERSION);
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = this.translateService.instant(this.DESCRIPTION);
      } else if(!this.firstFormGroup.controls['author_name'].value) {
        invalidField = this.translateService.instant(this.AUTHOR);
      }
      this.intercom.showToaster(updated_please_fill_details, `${updated_please_fill_info_for} ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else if(!this.uploadedFileName) {
      this.intercom.showToaster(updated_please_fill_details, updated_upload_doc_file, TOASTER_TYPES.ERROR);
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

   /*
    // jscpd:ignore-start
  */
  uploadDocumentFile() {
    const updated_failed_to_upload_file = this.translateService.instant(this.FAILED_TO_UPLOAD_FILE);
    const updated_not_possible_to_upload = this.translateService.instant(this.NOT_POSSIBLE_TO_UPLOAD);
    const updated_file_present = this.translateService.instant(this.FILE_PRESENT);
    const updated_failed_file_upload= this.translateService.instant(this.FAILED_FILE_UPLOAD);
    const updated_there_was_error = this.translateService.instant(this.THERE_WAS_ERROR);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.CONFIRM_DOC_CREATION",
        description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.CONFIRM_DOC_CREATION_DESC',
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
        const fileType: any = 'DOCUMENT_FILE'
        const uploadReq = {
          blobPath: `${this.data.programName}-${this.documentName}-${this.version}`,
          fileType: fileType,
          filename: this.documentFile.name,
          signingAgent: 'CLIENT_SIGNED'
        };
        const successDialogRef = this.dialog.open(UploadPopupComponent, {
          data: {
            title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.SUCCESS',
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
                    fileType: "DOCUMENT_FILE",
                    isActive: true,
                    size: this.documentFile.size,
                    name: this.firstFormGroup.controls['documentName'].value,
                    version: this.firstFormGroup.controls['documentVersion'].value,
                    description: this.firstFormGroup.controls['description'].value,
                    author: this.firstFormGroup.controls['author_name'].value
                  }
                  this.createDocument(uploadReq);
                },
                (error => {
                  this.intercom.showToaster(updated_failed_to_upload_file, updated_not_possible_to_upload, TOASTER_TYPES.ERROR);
                })
              );
            } else if (x.status == 208) {
              this.intercom.showToaster(updated_failed_to_upload_file, updated_file_present, TOASTER_TYPES.ERROR);
            } else {
              this.intercom.showToaster(updated_failed_to_upload_file, updated_not_possible_to_upload, TOASTER_TYPES.ERROR);
            }
          },
          (error => {
            this.intercom.showToaster(updated_failed_file_upload, updated_there_was_error, TOASTER_TYPES.ERROR);
          })
        );
      } else {
      }
    });

  }

  /*
    // jscpd:ignore-end
  */

  createDocument(uploadReq: any){
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_document_created_success = this.translateService.instant(this.DOCUMENT_CREATED_SUCCESS);
    const updated_document_creation_failed = this.translateService.instant(this.DOCUMENT_CREATION_FAILED);
    const updated_doc_creation_failed_due_to = this.translateService.instant(this.DOC_CREATION_FAILED_DUE_TO);
    const updated_access_denied = this.translateService.instant(this.ACCESS_DENIED);
    const updated_not_have_permission= this.translateService.instant(this.NOT_HAVE_PERMISSION);

    this.programDataResourceService.createDocumentDataUsingPOST(uploadReq).subscribe(
      (data: any) => {

        let successMessage = data.msg ? data.msg :updated_document_created_success;
        this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
        const reqData = { programId: this.data.programId, programName: this.data.programName };
        this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
      }, (err) => {
        let errorDetail = err?.error?.detail||'undefined';
        let title = this.translateService.instant(this.DOCUMENT_CREATION_FAILED);
        let desc = this.translateService.instant(this.DOC_CREATION_FAILED_DUE_TO, { errorDetail });
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      }
    );

  }
  

}
/*
    // jscpd:ignore-end
  */
