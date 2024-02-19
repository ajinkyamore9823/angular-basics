import { Component, EventEmitter, HostListener, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { HttpClient } from '@angular/common/http';
import { AllProjectDataDTO, BinaryFileReqDTO, BinaryFileUpdateRequestDTO, CreateProjectDTO, ProjectDataResourceService, ProjectUpdateDTO, ScreenshotDetailsReqDTO } from 'api-lib';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ScreenshotDetailsDTO } from 'api-lib/model/screenshotDetailsDTO';
import { TermsConditionPopupComponent } from '../terms-condition-popup/terms-condition-popup.component';

@Component({
  selector: 'lib-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss']
})
export class CreateProjectComponent implements OnInit {
  @Output() fileDropped = new EventEmitter<any>();

  @ViewChild('stepper') private myStepper: MatStepper;

  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  public file:any;
  public heroImage:any;
  dataSource = new MatTableDataSource<any>();
  fileName:any;
  fileSize:any;
  fileData:any;
  screenshotMetadata = [];
  editPageOpen: boolean = false;
  termsConditionsFlag;
  currentProject: any;
  uploadedFileName:any = null;
  projectName:any;
  version:any;
  heroImageUrl:any;
  storeHeroImageUrl:any;
  projectId:any;
  addMoreButtonClicked:any = false;
  screenshots: any[] = [null, null, null];
  screenshotUrls: SafeUrl[] = [null, null, null];
  contentOptions = {
    createBtn: 'Next',
    cancleBtn: 'Cancel',
    tab: ['Create Project'],
    onCreateClicked: this.saveProject.bind(this),
    onCancleClicked: this.cancelClicked.bind(this) 
  };

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private httpClient: HttpClient,
    private _formBuilder: FormBuilder,
    private intercom: IntercomService,
    public projectDataResourceService: ProjectDataResourceService,
    private sanitizer: DomSanitizer
    ) {

    const navigation = this.router.getCurrentNavigation();
    this.projectId = navigation?.extras.state?.id;

    this.firstFormGroup = this._formBuilder.group({
      applicationName: ['', Validators.required],
      supportEmail: ['', [Validators.required, Validators.email]],
      description: ['', Validators.required],
      locals: ['', Validators.required]
    });

    this.secondFormGroup = this._formBuilder.group({
      
    });

    this.thirdFormGroup = this._formBuilder.group({
      version: ['', Validators.required],
      package_description: ['', Validators.required]
    });
   }

  ngOnInit(): void {
    this.editPageOpen = this.checkEditPageOpen();
    if(this.editPageOpen) {
      this.setEditProjectDetails(this.projectId);
    }
  }

  checkEditPageOpen() {
    let routeDetails = this.router.url.split('/');
    return routeDetails[routeDetails.length - 1] === 'edit-project' ? true : false;
  }

  setEditProjectDetails(id) {
    this.projectDataResourceService.getAllProgramByIdUsingGET(id).subscribe(
      (data: any) => {
        this.currentProject = data;
        const project: AllProjectDataDTO = data;

        console.log("data is coming from get project All detaill ", data);
        const heroImage: ScreenshotDetailsDTO = project.screenshotDetails[0];

        this.firstFormGroup.controls['applicationName'].setValue(project.name);
        this.firstFormGroup.controls['supportEmail'].setValue(project.email);
        this.firstFormGroup.controls['description'].setValue(project.description);
        this.firstFormGroup.controls['locals'].setValue(project.locals);
        // const url = heroImage.screenshotUrl + '?' + heroImage.uploadSecurityData;

        this.loadHeroImage(project);
        this.loadScreenshots(project);
        this.loadBinaryFile(project);
        this.uploadedFileName = project.binaryFile[0].binaryFileName;
        this.thirdFormGroup.controls['version'].setValue(project.binaryFile[0].version);
        this.thirdFormGroup.controls['package_description'].setValue(project.binaryFile[0].description);
      },
      (error: any) => {
        console.error('Error fetching project data:', error);
      }
    );

  }

  loadBinaryFile(project) {
    this.projectDataResourceService.getSASTokenUsingGET(project.id, 'BINARY_FILE').subscribe((x: any) => {
      const url = project.binaryFile[0].fileUrl + '?' + x.token;
      this.httpClient.get(url, {
        responseType: 'blob'
      }).subscribe(
        (blob: Blob) => {
          console.log("binary file is coming from cloud", blob);
          const file = new File([blob], project.binaryFile[0].binaryFileName, {type: blob.type, lastModified: Date.now()});
          this.file = file;
        },
        (error => {
          console.log('Error: ', error);
        })
      );
    }) 
  }  

  loadScreenshots(project) {
    if (project.screenshotDetails && project.screenshotDetails.length > 1) {
      if (project.screenshotDetails.length > 4) {
        this.addMoreButtonClicked = true;
        this.screenshots.push(null);
        this.screenshotUrls.push(null);
      }

      for (let i = 1; i < project.screenshotDetails.length; i++) {
        let screenshotDetail = project.screenshotDetails[i];
        this.projectDataResourceService.getSASTokenUsingGET(screenshotDetail.id, 'SCREENSHOT_FILE').subscribe((x: any) => {
          const url = screenshotDetail.screenshotUrl + '?' + x.token;
          this.httpClient.get(url, {
            responseType: 'blob'
          }).subscribe(
            (blob: Blob) => {
              console.log("Screenshot is coming from cloud", blob);
              // let screenshotUrl = "https://sakampdemocentindia01.blob.core.windows.net/infotainment-storage/project-storage/Maruti Application-v.2.1/Screenshot from 2024-01-11 16-21-31.png";

              let url = new URL(screenshotDetail.screenshotUrl);
              // let imageName = url.pathname.split('/').pop();
              let fileName = decodeURIComponent(url.pathname.split('/').pop());

              console.log(fileName);
              this.screenshots[i - 1] = new File([blob], fileName, { type: blob.type, lastModified: Date.now() });;
              this.screenshotUrls[i - 1] = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(blob));
            },
            (error => {
              console.log('Error fetching screenshot: ', error);
            })
          );
        });
      }
    } else {
      console.log('No additional screenshots available to load.');
    }
  }

  loadHeroImage(project) {
    this.projectDataResourceService.getSASTokenUsingGET(project.screenshotDetails[0].id, 'HERO_IMAGE_FILE').subscribe((x: any) => {
        const url = project.screenshotDetails[0].screenshotUrl + '?' + x.token;
        this.httpClient.get(url, {
          responseType: 'blob'
        }).subscribe(
          (blob: Blob) => {
            console.log("hero image is coming from cloud", blob);
            let url = new URL(project.screenshotDetails[0].screenshotUrl);
            // let imageName = url.pathname.split('/').pop();
            let fileName = decodeURIComponent(url.pathname.split('/').pop());
            console.log(fileName);
            this.heroImage = new File([blob], fileName, { type: blob.type, lastModified: Date.now() });;;
            this.heroImageUrl = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(blob));
          },
          (error => {
            console.log('Error: ', error);
          })
        );
      }) 
  }

  selectionChange(event) {
    if(event.selectedIndex == 2) {
      this.contentOptions.createBtn = 'Submit';
    } else {
      this.contentOptions.createBtn = 'Next';
    }
    if(event.selectedIndex == 1) {
      this.contentOptions.cancleBtn = 'Back';
      this.contentOptions.createBtn = 'Next';
    } else {
      this.contentOptions.cancleBtn = 'Cancel';
    }
  }


  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }


  saveProject() {
    if(this.myStepper.selectedIndex === 0) {
      this.projectDetailsFormValidation();
    } else if(this.myStepper.selectedIndex ===1) {
      this.projectMediavalidation();
    } else if(this.myStepper.selectedIndex === 2) {
      this.projectBinariesValidation();
    }
  }

  saveNewProject() {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm New Project Creation",
        description: 'Do you want to proceed with Project Creation ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.projectName = this.firstFormGroup.controls['applicationName'].value;
        this.version = this.thirdFormGroup.controls['version'].value;
        this.uplaodHeroImageFile();
        this.uploadScreenshots();
        this.uploadBinaryFile();
      } else {
      console.log("failure");
      }
    });
  }

  uplaodHeroImageFile() {
    if (!this.heroImage) {
      this.intercom.showToaster('No file selected', 'Please select a file', TOASTER_TYPES.ERROR);
      return;
    }
    const fileType:any = "HERO_IMG_FILE";
    const uploadReq = {
      blobPath: `${this.projectName}-${this.version}/`,
      fileType: fileType,
      filename: this.heroImage.name,
      signingAgent: 'CLIENT_SIGNED'
    };
    console.log("request dto before api call", uploadReq);
    const uploadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: this.heroImage.name,
        description: 'The file is Uploading please wait…',
        progressTitle: '',
        showLoading: true,
      }
    });
    console.log("upload re before api call 2344", uploadReq);
    this.projectDataResourceService.createFlUpldReqUsingGET(uploadReq.blobPath,uploadReq.filename,uploadReq.fileType).subscribe(
      (x: any) => {
        if(x.fileStorageUrl && x.uploadSecurityData) {
          const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
          const formData: FormData = new FormData();
          formData.append('file', this.heroImage);
    
          this.httpClient.put(url, this.heroImage, {
            headers: {
              'x-ms-blob-type': 'BlockBlob',
              'x-ms-version': '2021-02-12',
              'Access-Control-Allow-Origin': '*'
            }
          }).subscribe(
            (data:any) => {
              console.log("response data is coming from cloud....",data);
              uploadingPopup.close();
              this.storeHeroImageUrl = x.fileStorageUrl;
              this.screenshotMetadata.push({
                screenshotUrl: x.fileStorageUrl,
                fileSize: this.heroImage.size,
                uploadSecurityData: [x.uploadSecurityData],
                fileSource: "AZURE_BLOB_STORAGE",
                isActive: true,
                signingAgent: "CLIENT_SIGNED",
                fileType: "HERO_IMG_FILE"
            });
            },
            (error => {
              uploadingPopup.close();
              this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
              console.log('Error: ', error);
            })
          );
        } else if (x.status == 208) {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'File is already present. Try some another file to upload.', TOASTER_TYPES.ERROR);
        } else {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
        }
      },
      (error => {
        uploadingPopup.close();
        this.intercom.showToaster('Failed to create file upload request', 'There was an error uploading store hero image request.', TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
      })
    );
  }

  uploadScreenshots() {
    this.screenshots.forEach((screenshot, index) => {
      if (!screenshot) {
        console.log('No file selected for screenshot ' + (index + 1) + ', skipping upload.');
        return;
      }
    const fileType:any = 'SCREENSHOT_FILE';
    const uploadReq = {
      blobPath: `${this.projectName}-${this.version}/`,
      fileType: fileType,
      filename: screenshot.name,
      signingAgent: 'CLIENT_SIGNED'
    };
    console.log("request of sreenshots dto before api call", uploadReq);
    const uploadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: screenshot.name,
        description: 'The file is Uploading please wait…',
        progressTitle: '',
        showLoading: true,
      }
    });
    
    this.projectDataResourceService.createFlUpldReqUsingGET(uploadReq.blobPath,uploadReq.filename,uploadReq.fileType).subscribe(
      (x: any) => {
        if(x.fileStorageUrl && x.uploadSecurityData) {
          const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
          const formData: FormData = new FormData();
          formData.append('file', screenshot);
    
          this.httpClient.put(url, screenshot, {
            headers: {
              'x-ms-blob-type': 'BlockBlob',
              'x-ms-version': '2021-02-12',
              'Access-Control-Allow-Origin': '*'
            }
          }).subscribe(
            (data:any) => {
              console.log("response data is coming from cloud....for screenshot",data);
              uploadingPopup.close();
              this.screenshotMetadata.push({
                screenshotUrl: x.fileStorageUrl,
                fileSize: screenshot.size,
                uploadSecurityData: [x.uploadSecurityData],
                fileSource: "AZURE_BLOB_STORAGE",
                isActive: true,
                signingAgent: "CLIENT_SIGNED",
                fileType: "SCREENSHOT_FILE"
            });
            },
            (error => {
              uploadingPopup.close();
              this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
              console.log('Error: ', error);
            })
          );
        } else if (x.status == 208) {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'File is already present. Try some another file to upload.', TOASTER_TYPES.ERROR);
        } else {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
        }
      },
      (error => {
        uploadingPopup.close();
        this.intercom.showToaster('Failed to create file upload request', 'There was an error uploading screenshot request.', TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
      })
    );
    });
  }

  projectMediavalidation() {
    if (!this.heroImage) {
      this.intercom.showToaster('Please fill missing details', `Please uplaod hero image`, TOASTER_TYPES.ERROR);
      return;
    } else if (!this.editPageOpen) {
      const dialogRef = this.dialog.open(TermsConditionPopupComponent, {
        width: '65%',
        height: '60%',
      });

      dialogRef.componentInstance.accept.subscribe(() => {
        this.termsConditionsFlag = true;
        this.myStepper.next();
        console.log('User accepted the terms');
      });

      dialogRef.componentInstance.decline.subscribe(() => {
        this.termsConditionsFlag = false;
        //this.myStepper.next();
        console.log('User declined the terms');
      });
    } else {
      this.myStepper.next();
    }

  }

  cancelClicked() {
    if (this.editPageOpen) {
      if (this.myStepper.selectedIndex === 1) {
        this.myStepper.previous();
      } else {
        this.router.navigate(['/screens/project-management/projects']);
      }
    } else {
      if (this.myStepper.selectedIndex === 1) {
        this.myStepper.previous();
      } else {
        this.router.navigate(['/screens/project-management/projects']);
      }
    }
  }

  addButtonClicked(event: Event){
    console.log("add more button clicked", this.addMoreButtonClicked);
    this.addMoreButtonClicked = true;
    if (this.screenshots.length < 4) {
      this.screenshots.push(null);
      this.screenshotUrls.push(null);
    }
  }

  projectDetailsFormValidation() {
    if(this.firstFormGroup.invalid) {
      this.firstFormGroup.markAllAsTouched();
      let invalidField = 'support email';
      if(!this.firstFormGroup.controls['applicationName'].value) {
        invalidField = 'application name'
      } else if(!this.firstFormGroup.controls['supportEmail'].value) {
        invalidField = 'support email'
      } else if(!this.firstFormGroup.controls['description'].value) {
        invalidField = 'description'
      } else if(!this.firstFormGroup.controls['locals'].value) {
        invalidField = 'locals'
      }
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      this.myStepper.next();
    }
  }

  projectBinariesValidation() {
    if(this.thirdFormGroup.invalid) {
      this.thirdFormGroup.markAllAsTouched;
      let invalidField = '';
      if(!this.thirdFormGroup.controls['version'].value) {
        invalidField = 'version';
      } else if(!this.thirdFormGroup.controls['package_description'].value) {
        invalidField = 'package description'
      }
      this.intercom.showToaster('Please fill missing details', `Please fill information for ${invalidField}`, TOASTER_TYPES.ERROR);
      return;
    } else if(!this.uploadedFileName) {
      this.intercom.showToaster('Please fill missing details', `Please upload binary file`, TOASTER_TYPES.ERROR);
      return;
    } else {
      if (this.editPageOpen) {
        this.updateProject();
      } else {
        this.saveNewProject();
      }
    }
  }

  updateProject(){
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Project Updation",
        description: 'Do you want to proceed with Project Updation ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.projectName = this.firstFormGroup.controls['applicationName'].value;
        this.version = this.thirdFormGroup.controls['version'].value;
        this.uplaodHeroImageFile();
        this.uploadScreenshots();
        this.uploadBinaryFile();
      } else {
      console.log("failure");
      }
    });
  }
  

  handleHeroImageUpload(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.heroImage = event.target.files[0];
      console.log('Selected image:', this.heroImage);
      this.heroImageUrl = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(this.heroImage));
    }
  }

  handleImageUpload(event: any, index: number) {
    const file = event.target.files[0];
    if (file && file.type.match(/image\/*/)) {
      this.screenshots[index] = file;
      this.screenshotUrls[index] = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(file));
    }
  }

  handleFileSelect(event: any) {
    console.log("files selected in handle", event.target.files);
    this.file = event.target.files[0];
    if(this.file.type.includes('zip') || this.file.name.includes('.zip')) {
      this.intercom.showToaster('Invalid File Format', 'Please upload RPM file.', TOASTER_TYPES.ERROR);
    } else if (this.file) {
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'Processing…',
          description: `The file is extracting please wait Do not cancel the action.`,
          progressTitle: this.file.name,
          showLoading: true,
        }
      });
      dialogRef.disableClose = true;
      this.fileName = this.file.name;
      this.fileSize = (this.file.size / (1024*1024)).toFixed(2);
      this.fileData = true;
      //this.contentOptions.isDisabled = false ;
      dialogRef.close();
    }
    if (event.target.files && event.target.files.length > 0) {
      this.uploadedFileName = event.target.files[0].name;
      console.log("file selected ", this.uploadedFileName);
    }
  }

  uploadBinaryFile() {
    if (!this.file) {
      this.intercom.showToaster('No file selected', 'Please select a file', TOASTER_TYPES.ERROR);
      return;
    }
    const fileType: any = 'BINARY_FILE'
    const uploadReq = {
      blobPath: `${this.projectName}-${this.version}/`,
      fileType: fileType,
      filename: this.file.name,
      signingAgent: 'CLIENT_SIGNED'
    };
    console.log("request dto before api call", uploadReq);
    const uploadingPopup = this.dialog.open(PopupComponent, {
      data: {
        title: this.file.name,
        description: 'The file is Uploading please wait…',
        progressTitle: '',
        showLoading: true,
      }
    });
    
    this.projectDataResourceService.createFlUpldReqUsingGET(uploadReq.blobPath,uploadReq.filename,uploadReq.fileType).subscribe(
      (x: any) => {
        if(x.fileStorageUrl && x.uploadSecurityData) {
          const url = x.fileStorageUrl + '?' + x.uploadSecurityData;
          const formData: FormData = new FormData();
          formData.append('file', this.file);
    
          this.httpClient.put(url, this.file, {
            headers: {
              'x-ms-blob-type': 'BlockBlob',
              'x-ms-version': '2021-02-12',
              'Access-Control-Allow-Origin': '*'
            }
          }).subscribe(
            (data:any) => {
              console.log("response data is coming from cloud....for binary file",data);
              uploadingPopup.close();
              if(this.editPageOpen) {
                let binaryFileDetails: BinaryFileUpdateRequestDTO | any;
                binaryFileDetails = {
                  id: this.currentProject.binaryFile[0].id,
                  filename: this.file.name,
                  fileSize: this.file.size,
                  fileStorageUrl: x.fileStorageUrl,
                  uploadSecurityData: [x.uploadSecurityData],
                  fileSource: 'AZURE_BLOB_STORAGE',
                  signingAgent: 'CLIENT_SIGNED',
                  fileType: 'BINARY_FILE',
                  isActive: true,
                  version: this.thirdFormGroup.controls['version'].value,
                  description: this.thirdFormGroup.controls['package_description'].value,
                  createdBy: this.currentProject.binaryFile[0].createdBy,
                  createdOn: this.currentProject.binaryFile[0].createdOn
                }
                this.updateProjectDetails(binaryFileDetails);
              } else {
                let binaryFileDetails: BinaryFileReqDTO | any;
                binaryFileDetails = {
                  filename: this.file.name,
                  fileSize: this.file.size,
                  fileStorageUrl: x.fileStorageUrl,
                  uploadSecurityData: [x.uploadSecurityData],
                  fileSource: 'AZURE_BLOB_STORAGE',
                  signingAgent: 'CLIENT_SIGNED',
                  fileType: 'BINARY_FILE',
                  isActive: true,
                  version: this.thirdFormGroup.controls['version'].value,
                  description: this.thirdFormGroup.controls['package_description'].value
                }
                this.createNewProject(binaryFileDetails);
              }
            },
            (error => {
              uploadingPopup.close();
              this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
              console.log('Error: ', error);
            })
          );
        } else if (x.status == 208) {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'File is already present. Try some another file to upload.', TOASTER_TYPES.ERROR);
        } else {
          uploadingPopup.close();
          this.intercom.showToaster('Failed to upload file', 'It was not possible to upload this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
        }
      },
      (error => {
        uploadingPopup.close();
        this.intercom.showToaster('Failed to create file upload request', 'There was an error creating a file upload request.', TOASTER_TYPES.ERROR);
        console.log('Error: ', error);
      })
    );
  }


  createNewProject(binaryFileDetails){
    let uploadReq: CreateProjectDTO | any;
    uploadReq = {
      name: this.firstFormGroup.controls['applicationName'].value,
      email: this.firstFormGroup.controls['supportEmail'].value,
      description: this.firstFormGroup.controls['description'].value,
      locals: this.firstFormGroup.controls['locals'].value,
      termsConditionsFlag: this.termsConditionsFlag ? 'accepted' : 'declined',
      heroImgUrl: this.storeHeroImageUrl,
      binaryFileName: binaryFileDetails,
      status: 'ACTIVE',
      screenshotDetails: this.screenshotMetadata
    }

    console.log("upload request before api call 21212321313", uploadReq);

    this.projectDataResourceService.createProjectDataUsingPOST(uploadReq).subscribe((resp) => {
        let successMessage = 'Project created successfully !';
        this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
        this.router.navigate(['/screens/project-management/projects']);
    }, (err) => {
      let title = 'Project Creation Failed';
      let desc = `Project creation failed due to "${err?.error?.detail}"`;
      if(err.status === 403){
        title = "Access Denied"
        desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });
  }


  updateProjectDetails(binaryFileDetails) {
    let uploadReq: ProjectUpdateDTO | any;
    uploadReq = {
      id: this.currentProject.id,
      createdBy: this.currentProject.createdBy,
      createdOn: this.currentProject.createdOn,
      name: this.firstFormGroup.controls['applicationName'].value,
      email: this.firstFormGroup.controls['supportEmail'].value,
      description: this.firstFormGroup.controls['description'].value,
      locals: this.firstFormGroup.controls['locals'].value,
      termsConditionsFlag:'accepted',
      heroImgUrl: this.storeHeroImageUrl,
      binaryFileName: binaryFileDetails,
      status: 'ACTIVE',
      screenshotDetails: this.screenshotMetadata
    }
    this.projectDataResourceService.updateProjectDataUsingPUT(uploadReq).subscribe((resp) => {
      let successMessage = 'Project Updated successfully !';
      this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
      this.router.navigate(['/screens/project-management/projects']);
    }, (err) => {
      let title = 'Project Updation Failed';
      let desc = `Project Updation failed due to "${err?.error?.detail}"`;
      if (err.status === 403) {
        title = "Access Denied"
        desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    });

  }

}
