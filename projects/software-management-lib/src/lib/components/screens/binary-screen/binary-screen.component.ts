import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter, ViewChild, OnDestroy } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService, PackageDataResourceService } from 'api-lib';
import { emailValidator, ErrorHandlingService, PopupComponent, IntercomService, TOASTER_TYPES, MenuService, UserAuthority } from 'common-lib';
import * as moment_ from 'moment';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { BinaryPopupComponent } from '../binary-popup/binary-popup.component';
import { AbstractControl } from '@angular/forms';
import { BinaryFileDetailsResourceService, SoftwareVersionResourceService } from 'api-lib';
import { Subscription } from "rxjs";

const moment = moment_;

@Component({
  selector: 'lib-binary-screen',
  templateUrl: './binary-screen.component.html',
  /*
    // jscpd:ignore-start
  */
  styleUrls: ['./binary-screen.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({
        height: '0px',
        minHeight: '0',
        visibility: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        visibility: 'visible'
      })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})

export class BinaryScreenComponent implements OnInit, OnDestroy {
   /*
    // jscpd:ignore-end
  */
  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue: any;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  constructor(
    private intercom: IntercomService,
    public deviceTypeController: DeviceTypeControllerService, 
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private dialog: MatDialog,
    private binaryFileDetailsResourceService: BinaryFileDetailsResourceService,
    private softwareVersionResourceService: SoftwareVersionResourceService,
    private packageDataResourceService: PackageDataResourceService,
    public menuService: MenuService

    ) { }

 /*
    // jscpd:ignore-start
  */
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  @Output() contentOptionValue: EventEmitter<any> = new EventEmitter();
  @Input() versionNumber: any;

  /*
    // jscpd:ignore-end
  */

     /*
    // jscpd:ignore-start
  */
  innerDisplayedColumns = ['Component File Name', 'Version No'];

  @Input() displayedColumns = ['SOFTWARE MANIFEST FILE', 'VERSION NUMBER', 'COMPONENT COUNT'];

  public expandedElement: any;

  @Input() tabs = ['Package Components', 'Upload File'];
  @Input() activeTab = 'Package Components';
  @Input() fileData: any;
  @ViewChild('fromDateTime') fromDateTimeEl: any;

  updateUserForm: UntypedFormGroup;
  public newSWPkgForm: UntypedFormGroup;
  deciveType: any;
  isCompValid: boolean = false;
  isDisabled: boolean = true;
  
  // @Input() isDisabled: boolean;
  // @Input() contentOptions: any = {};
  @Input() formData: any = {

    title: '',
    target: '',
    description: '',
    deviceType: '',
    activationDate: null
  };
   /*
    // jscpd:ignore-end
  */

  contentOptions = {
    createBtn: 'Create',
    cancleBtn: 'Cancel',
    tab: ['Create Bundled Package'],
    onCreateClicked: this.binaryMappingSubmit.bind(this),
    onCancleClicked: this.goBack.bind(this),
    // isDisabled : this.isDisabled,
    permissions:[UserAuthority.FILE_MANAGEMENT.CREATE_PACKAGE_VERSION,UserAuthority.FILE_MANAGEMENT.CREATE_PACKAGE_VERSION],
  };

  deviceType;
  deviceTypeOptions = [];
  showC = false;
  selectedDate = null;
  selectedTime = null;
  binaryFileFormSubmit: boolean = false;
  selectedDeviceTypeOption: any;
  selectedBinaryFileOption: any;
  selectedDigestData: any;
  selectedDigestMethod: any;
  selectedPackageVersion: any;
  packageVersionOptions = [];
  binaryFileOptions = [];
  digestDataOptions = [
    {
      key: 'JSiqoU61pSPel+J6WuvDVA=='
    }
  ];
  digestMethodOptions = [
    {
      key: 'M50'
    }
  ]

  /*
    // jscpd:ignore-start
  */
  toggleRow(element: any) {
    this.expandedElement = this.expandedElement === element ? null : element;
    const filteredData = this.fileData.filter((x: any) => {
      if (x.OpSoftwareManifestCollection.OpSoftwareManifest['component-file-name'] === element['SOFTWARE MANIFEST FILE']) {
        return x;
      }
    });
    this.innerDataSource = this.fileData[0]?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map((x: any) => {
      return { 'Component File Name': x['component-file-name'], 'Version No': x['version-number'] };
    });
    console.log('selected element', element, filteredData, this.innerDataSource);
  }

  getColumn(c) {
    return c.replace(/ /g, '');
  }

  goBack() {
    this.router.navigateByUrl('/screens/package-management/packages');
  }

  showCalender() {
    this.showC = !this.showC;
  }

  // Assume you have a function in your calendar component that handles date selection
handleDateSelection(selectedDate: Date) {
  // Update the selectedDate property with the selected date
  this.selectedDate = selectedDate;

  // Hide the calendar after selecting a date (optional)
  this.showC = false;
}


  afterDateSelected(date) {
    this.selectedDate = date;
    if(this.selectedDate < new Date()) {
      this.intercom.showToaster('Invalid Date', 'Past Date/Time Selected!\n Please select a valid date!', TOASTER_TYPES.ERROR);
      this.selectedDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;  
    }
  }


  // checkPageValidation(data: any) {
  //  if (this.newSWPkgForm.valid && this.selectedDate && this.formData.deviceType && data.createBtn == 'Upload') {
  //     this.isDisabled = false;
  //     this.contentOptions.createBtn = 'Upload';
  //   }
  //   else {
  //     this.isDisabled = true;
  //     this.contentOptions.createBtn = 'Upload';
  //   }
  //   if (Object.keys(data).length > 0 && data.createBtn == 'Next') {
  //     this.isDisabled = false;
  //     this.contentOptions.createBtn = 'Next';
  //     this.contentOptionValue.emit({ ...this.contentOptions });
  //   }
  //   // this.contentOptions.isDisabled = this.isDisabled;
  //   this.contentOptionValue.emit({ ...this.contentOptions });
  // }
  /*
    // jscpd:ignore-end
  */
/*
    // jscpd:ignore-start
  */
  ngOnChanges() {
    if (this.formData) {
      console.log('formdata changed', this.formData);
      this.formDataChanged.emit(this.formData);
    }
    this.showC = false;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
      this.getAllBinaryFiles();
    });
    this.newSWPkgForm = new UntypedFormGroup({
      swName: new UntypedFormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),
      description: new UntypedFormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
      esTime: new UntypedFormControl(null, [Validators.required, Validators.maxLength(30)])
    });
    this.getAllSoftwareVersions();
    this.getAllDevices();

    // console.log("datasource>>>>>>>>>>.", this.dataSource)

    // this.deviceTypeController.getDeviceTypesUsingGET(1, 1000).subscribe((resp: any) => {

    //   this.deviceTypeOptions = resp.content;

    // })

    this.showC = false;
  }
  /*
      // jscpd:ignore-end
  */

  // hasAuthority(authority: string): boolean {
  //   const authorities = this.menuService.getClickedMenuItemAuthorities();
  //   console.log('Checking Authority:', authority, 'User Authorities:', authorities);
  //   return authorities.includes(authority);
  // }

  getAllSoftwareVersions() {
    this.softwareVersionResourceService.getAllSoftwareVersionUsingGET().subscribe((resp: any) => {
      this.packageVersionOptions = resp;
    });
  }

    /*
      // jscpd:ignore-start
  */ 
  getAllBinaryFiles() {
    this.binaryFileDetailsResourceService.getAllBinaryFileDetailsByCustomerIdUsingGET(this.selectedCustomerId).subscribe((resp: any) => {
      this.binaryFileOptions = resp;
    });
  }

  getAllDevices() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 1000).subscribe((resp: any) => {
          this.deviceTypeOptions = resp.content.map((option: any) => ({
            ...option,
            deviceOptions: option.deviceType + '  -  ' + option.deviceTypeName + '  -  ' + option.protocolSupport.protocolName,
          }));
        });
      }
    });
  }
  /*
      // jscpd:ignore-end
  */

  createPackage() {
    console.log('clicked');
  }

  onPackageClicked() {
    this.router.navigate(['/screens/software-version/packages']);
  }
  onBinaryClicked(){
    this.router.navigate(['/screens/binary-upload/packages']);
  }

  updateUser() { }


  selectedTab(tab) {
    this.activeTab = tab;
    this.newSWPkgForm.markAsUntouched();
  }



  // this.newSWPkgForm.reset(); }

  onUploadClicked() { }

  afterSelectingPackageVersion(data) {
    this.selectedPackageVersion = data;
  }

  afterSelectingBinaryFile(data) {
    this.selectedBinaryFileOption = data;
  }

  afterSelectingDigestData(data) {
    this.selectedDigestData = data.key;
  }

  afterSelectingDigestMethod(data) {
    this.selectedDigestMethod = data.key;
  }

  afterSelectingDeviceType(data) {
    this.selectedDeviceTypeOption = data;
  }

  checkTabAfterValue(createDBtn) {
    // this.checkPageValidation(createDBtn);



    // this.contentOptions.createBtn = createDBtn.createBtn



    // this.contentOptions.isDisabled = createDBtn.isDisabled



    //this.contentOptionValue.emit({isDisabled :createDBtn.isDisabled, createBtn: createDBtn.createBtn});



    //console.log('tabsss',this.contentOptions);

  }


  callShLib() {
    this.child.selectTab(1);
    this.forBtnValue.changeTab();
  }

  /**
   * Method to validate binary form data
   */
  binaryMappingFormValidate() {
    const formValues = this.newSWPkgForm.value;
    let invalidField = '';
    if(!this.newSWPkgForm.valid
      || !this.selectedDeviceTypeOption
      || !this.selectedBinaryFileOption
      || !this.selectedPackageVersion
      || !this.selectedDigestData
      || !this.selectedDigestMethod) {
      if(!formValues.swName) {
        invalidField = 'enter package name';
      } else if(!formValues.description) {
        invalidField = 'enter package description';
      } else if(!this.selectedDeviceTypeOption) {
        invalidField = 'select device type'
      } else if(!this.selectedDate) {
        invalidField = 'select effective Date';
      }  else if(!this.selectedPackageVersion) {
        invalidField = 'select package version'
      } else if(!this.selectedBinaryFileOption) {
        invalidField = 'select binary file'
      } else if(!this.selectedDigestData) {
        invalidField = 'select digest data'
      } else if(!this.selectedDigestMethod) {
        invalidField = 'select digest method'
      } else if(!formValues.esTime) {
        invalidField = 'enter estimate time';
      }
    }
    return invalidField;
  }

  /**
   * Method to save binary mapping details
   */
  saveBinaryMappingDetails(requestJSON) {
    this.intercom.showToaster('Please wait', `Binary file is mapping !`, TOASTER_TYPES.LOADING, 20);
    this.packageDataResourceService.createFileDownloadReqUsingPOST(requestJSON).subscribe((resp) => {
      this.intercom.showToaster('Success', 'Binary File mapped successfully !', TOASTER_TYPES.SUCCESS);
      this.router.navigate(['/screens/package-management/packages']);
    }, (err) => {
      let title = 'Binary Mapping Failed';
      let desc = `Binary mapping failed due to "${err?.error?.detail}"`;
      if(err.status === 403){
        title = "Access Denied"
        desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }

  /**
   * Method to handle binary form submit
   */
  binaryMappingSubmit() {
    console.log("check newSWPkgForm - ", this.newSWPkgForm);
    this.binaryFileFormSubmit = true;
    this.newSWPkgForm.markAllAsTouched();
    const formValues = this.newSWPkgForm.value;
    const isFormDataMissing = this.binaryMappingFormValidate();
    if(isFormDataMissing) {
      this.intercom.showToaster('Please fill missing details', `Please ${isFormDataMissing}`, TOASTER_TYPES.ERROR);
      return;
    } else {
      // const effectiveDate = moment(this.selectedDate).format('YYYY-MM-DD HH:mm:ss');
      const requestJSON = { 
        binaryFileDetailsName: this.selectedBinaryFileOption,
        contentType: 'SOFTWARE',
        deviceTypeName: this.selectedDeviceTypeOption.deviceType,
        deviceTypeId: this.selectedDeviceTypeOption.deviceTypeId,
        digestData: this.selectedDigestData,
        digestMethod: this.selectedDigestMethod,
        customerId: this.selectedCustomerId,
        effectiveDate: this.selectedDate,
        estimatedTime: parseInt(formValues.esTime),
        packageDescription: formValues.description,
        packageName: formValues.swName,
        softwareVersionName: this.selectedPackageVersion,
        blobPath: 'sw-manifests/', 
        uploadFileType: 'SW_BUNDLE_FILE'
      }
      this.saveBinaryMappingDetails(requestJSON);
    }
  }

  estimateTimeValidator(control: AbstractControl): { [key: string]: any } | null {
    const value = control.value;
  
    if (value === null || value === undefined || value === '') {
      return null; // Return null if the value is empty
    }
  
    const parsedValue = parseInt(value, 10); // Parse the value as an integer
  
    if (isNaN(parsedValue) || parsedValue < 1 || parsedValue > 100) {
      return { 'invalidEstimateTime': true }; // Return an error if it's not a valid number from 1 to 100
    }
  
    return null; // Value is valid
  }
  

}

