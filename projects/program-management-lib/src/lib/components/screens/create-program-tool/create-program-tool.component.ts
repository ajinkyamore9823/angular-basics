import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { EmulatorCreateDTO } from 'api-lib';
import { UploadPopupComponent } from '../../popups/upload-popup/upload-popup.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-create-program-tool',
  templateUrl: './create-program-tool.component.html',
  styleUrls: ['./create-program-tool.component.scss']
})
export class CreateProgramToolComponent implements OnInit {

  PLEASE_FILL_DETAILS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.PLEASE_FILL_DETAILS';
  PLEASE_FILL_INFO_FOR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.PLEASE_FILL_INFO_FOR';
  FAILED_TO_UPLOAD_FILE = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.FAILED_TO_UPLOAD_FILE';
  NOT_POSSIBLE_TO_UPLOAD = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.NOT_POSSIBLE_TO_UPLOAD';
  FILE_PRESENT = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.FILE_PRESENT';
  FAILED_FILE_UPLOAD = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.FAILED_FILE_UPLOAD';
  THERE_WAS_ERROR = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.THERE_WAS_ERROR';
  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.SUCCESS';
  TOOL_CREATED_SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.TOOL_CREATED_SUCCESS';
  TOOL_CREATION_FAILED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.TOOL_CREATION_FAILED';
  TOOL_DUE_TO = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.TOOL_DUE_TO';
  ACCESS_DENIED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.NOT_HAVE_PERMISSION';
  EMULATOR_NAME_FORM = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.EMULATOR_NAME_FORM';
  EMULATOR_VERSION_FORM = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.EMULATOR_VERSION_FORM';
  DESCRIPTION_FORM = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.DESCRIPTION_FORM';
  EMULATOR_FILE_FORM = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.EMULATOR_FILE_FORM';

  firstFormGroup: UntypedFormGroup;
  secondFormGroup: UntypedFormGroup;
  emulatorFile: any;
  uploadedFileName: any;
  emulatorName: any;
  version: any;
  data: any;
  contentOptions = {
    createBtn: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.UPLOAD',
    cancleBtn:'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.CANCEL',
    tab: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.NEW_TOOL',
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this)
  };

  constructor(
    public router: Router,
    public _formBuilder: UntypedFormBuilder,
    public intercom: IntercomService,
    public projectDataResourceService: ProjectDataResourceService,
    public dialog: MatDialog,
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

    this.firstFormGroup = this._formBuilder.group({
      emulatorName: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]],
      emulatorVersion: ['', Validators.required],
      description: ['', [Validators.required, Validators.maxLength(250), Validators.minLength(3)]]
    });

  }

  ngOnInit(): void {
  }

  /*
    // jscpd:ignore-start
  */
  saveProject() {
    this.basicInformationValidation();
  }

  cancelClicked() {
    const reqData = { programId: this.data.programId, programName: this.data.programName };
    this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
  }

  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  basicInformationValidation() {
    const updated_please_fill_details =  this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please_fill_info_for =  this.translateService.instant(this.PLEASE_FILL_INFO_FOR);

    if (this.firstFormGroup.invalid || !this.uploadedFileName) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = '';
      if (!this.firstFormGroup.controls['emulatorName'].value) {
        invalidField = this.translateService.instant(this.EMULATOR_NAME_FORM);
      } else if (!this.firstFormGroup.controls['emulatorVersion'].value) {
        invalidField = this.translateService.instant(this.EMULATOR_VERSION_FORM);
      } else if (!this.firstFormGroup.controls['description'].value) {
        invalidField = this.translateService.instant(this.DESCRIPTION_FORM);
      } else if (!this.uploadedFileName) {
        invalidField = this.translateService.instant(this.EMULATOR_FILE_FORM);
      }
      this.intercom.showToaster(updated_please_fill_details, `${updated_please_fill_info_for } ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      this.uploadEmulatorFile();
    }
  }
  /*
    // jscpd:ignore-end
  */

  handleFileSelect(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.uploadedFileName = event.target.files[0].name;
      this.emulatorFile = event.target.files[0];
    }
  }

   /*
    // jscpd:ignore-start
  */
  uploadEmulatorFile() {
    const updated_failed_to_upload_file =  this.translateService.instant(this.FAILED_TO_UPLOAD_FILE);
    const updated_not_possible_to_upload =  this.translateService.instant(this.NOT_POSSIBLE_TO_UPLOAD);
    const updated_file_present =  this.translateService.instant(this.FILE_PRESENT);
    const updated_failed_file_upload =  this.translateService.instant(this.FAILED_FILE_UPLOAD);
    const updated_there_was_error =  this.translateService.instant(this.THERE_WAS_ERROR);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.CONFIRM_NEW_TOOL_CREATION",
        description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.CONFIRM_NEW_TOOL_DESC',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.emulatorName = this.firstFormGroup.controls['emulatorName'].value;
        this.version = this.firstFormGroup.controls['emulatorVersion'].value;
        const fileType: any = 'EMULATOR_FILE'
        const uploadReq = {
          blobPath: `${this.data.programName}-${this.emulatorName}-${this.version}`,
          fileType: fileType,
          filename: this.emulatorFile.name,
          signingAgent: 'CLIENT_SIGNED'
        };
        const successDialogRef = this.dialog.open(UploadPopupComponent, {
          data: {
            title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_TOOL.SUCCESS',
            fileName: this.emulatorFile.name,
            progressTitle: '',
            showLoading: false,
          },
        });
        this.projectDataResourceService.createFlUpldReqUsingGET(uploadReq.blobPath, uploadReq.filename, uploadReq.fileType).subscribe(
          (x: any) => {
            if (x.fileStorageUrl && x.uploadSecurityData) {
              const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
              const formData: FormData = new FormData();
              formData.append('file', this.emulatorFile);

              this.httpClient.put(url, this.emulatorFile, {
                headers: {
                  'x-ms-blob-type': 'BlockBlob',
                  'x-ms-version': '2021-02-12',
                  'Access-Control-Allow-Origin': '*'
                }
              }).subscribe(
                (data: any) => {
                  successDialogRef.close();
                  let uploadReq: EmulatorCreateDTO | any;
                  uploadReq = {
                    programId: this.data.programId,
                    emulatorUrl: x.fileStorageUrl,
                    fileSource: 'AZURE_BLOB_STORAGE',
                    fileType: "EMULATOR_FILE",
                    isActive: true,
                    size: this.emulatorFile.size,
                    name: this.firstFormGroup.controls['emulatorName'].value,
                    version: this.firstFormGroup.controls['emulatorVersion'].value,
                    description: this.firstFormGroup.controls['description'].value
                  }
                  this.createTool(uploadReq);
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

  /*
    // jscpd:ignore-start
  */
  createTool(uploadReq: any) {
    const updated_success =  this.translateService.instant(this.SUCCESS);
    const updated_tool_created_success =  this.translateService.instant(this.TOOL_CREATED_SUCCESS);

    this.programDataResourceService.createToolForProgramUsingPOST(uploadReq).subscribe(
      (data: any) => {
  
        let successMessage = data.msg ? data.msg : updated_tool_created_success;
        this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
        const reqData = { programId: this.data.programId, programName: this.data.programName };
        this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
      }, (err) => {
        let errorDetail = err?.error?.detail||'undefined';
        let title = this.translateService.instant(this.TOOL_CREATION_FAILED);
        let desc = this.translateService.instant(this.TOOL_DUE_TO, { errorDetail });
        if (err.status === 403) {
          title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      }
    );

  }
  /*
      // jscpd:ignore-end
  */
}
