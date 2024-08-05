import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter, ViewChild, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService, PackageDataResourceService } from 'api-lib';
import { emailValidator, ErrorHandlingService, PopupComponent, IntercomService, TOASTER_TYPES, MenuService, UserAuthority } from 'common-lib';
import * as moment_ from 'moment';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { BinaryPopupComponent } from '../binary-popup/binary-popup.component';
import { AbstractControl } from '@angular/forms';
import { BinaryFileDetailsResourceService, SoftwareVersionResourceService } from 'api-lib';
import { Subscription } from "rxjs";
import { TranslateService } from '@ngx-translate/core';
/*
    // jscpd:ignore-start
  */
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
  INVALID_DATE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.INVALID_DATE';
  PAST_DATE_SELECTED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PAST_DATE_SELECTED';
  PLEASE_WAIT = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PLEASE_WAIT';
  BIN_FILE_MAPPING = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.BIN_FILE_MAPPING';
  SUCCESS = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SUCCESS';
  BIN_FILE_MAPPED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.BIN_FILE_MAPPED';
  BIN_MAPPING_FAILED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.BIN_MAPPING_FAILED';
  BIN_FAILED_DUE_TO = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.BIN_FAILED_DUE_TO';
  ACCESS_DENIED = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.NOT_HAVE_PERMISSION';
  PLEASE_FILL_DETAILS = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PLEASE_FILL_DETAILS';
  PLEASE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.PLEASE';
  ENTER_PKG_NAME = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_PKG_NAME';
  ENTER_PKG_DESC = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_PKG_DESC';
  SELECT_DEVICE_TYPE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DEVICE_TYPE';
  SELECT_EFFECTIVE_DATE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_EFFECTIVE_DATE';
  SELECT_PKG_VERSION = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_PKG_VERSION';
  SELECT_BIN_FILE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_BIN_FILE';
  SELECT_DIGEST_DATA = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DIGEST_DATA';
  SELECT_DIGEST_METHOD = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DIGEST_METHOD';
  ENTER_ESTIMATE_TIME_FORM = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_ESTIMATE_TIME_FORM';
  PACKAGE_COMPONENTS = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PACKAGE_COMPONENTS';
  UPLOAD_FILE = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.UPLOAD_FILE';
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
    public menuService: MenuService,
    private translateService: TranslateService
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

  @Input() tabs = [this.PACKAGE_COMPONENTS, this.UPLOAD_FILE];
  @Input() activeTab = this.PACKAGE_COMPONENTS;
  @Input() fileData: any;
  @ViewChild('fromDateTime') fromDateTimeEl: any;

  updateUserForm: FormGroup;
  public newSWPkgForm: FormGroup;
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
    createBtn: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.CREATE',
    cancleBtn: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.CANCEL',
    tab: ['SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.CREATE_BUNDLED_PACKAGE'],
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
    const updated_invalid_date = this.translateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.translateService.instant(this.PAST_DATE_SELECTED);

    this.selectedDate = date;
    if(this.selectedDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_date_selected, TOASTER_TYPES.ERROR);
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
    this.newSWPkgForm = new FormGroup({
      swName: new FormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),
      description: new FormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
      esTime: new FormControl(null, [Validators.required, Validators.maxLength(30)])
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
        invalidField = this.translateService.instant(this.ENTER_PKG_NAME);
      } else if(!formValues.description) {
        invalidField = this.translateService.instant(this.ENTER_PKG_DESC);
      } else if(!this.selectedDeviceTypeOption) {
        invalidField = this.translateService.instant(this.SELECT_DEVICE_TYPE);
      } else if(!this.selectedDate) {
        invalidField = this.translateService.instant(this.SELECT_EFFECTIVE_DATE);
      }  else if(!this.selectedPackageVersion) {
        invalidField = this.translateService.instant(this.SELECT_PKG_VERSION);
      } else if(!this.selectedBinaryFileOption) {
        invalidField = this.translateService.instant(this.SELECT_BIN_FILE);
      } else if(!this.selectedDigestData) {
        invalidField = this.translateService.instant(this.SELECT_DIGEST_DATA);
      } else if(!this.selectedDigestMethod) {
        invalidField = this.translateService.instant(this.SELECT_DIGEST_METHOD);
      } else if(!formValues.esTime) {
        invalidField = this.translateService.instant(this.ENTER_ESTIMATE_TIME_FORM);
      }
    }
    return invalidField;
  }

  /**
   * Method to save binary mapping details
   */
  saveBinaryMappingDetails(requestJSON) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_bin_file_mapping = this.translateService.instant(this.BIN_FILE_MAPPING);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_bin_file_mapped = this.translateService.instant(this.BIN_FILE_MAPPED);
    

    this.intercom.showToaster(updated_please_wait, updated_bin_file_mapping, TOASTER_TYPES.LOADING, 20);
    this.packageDataResourceService.createFileDownloadReqUsingPOST(requestJSON).subscribe((resp) => {
      this.intercom.showToaster(updated_success, updated_bin_file_mapped, TOASTER_TYPES.SUCCESS);
      this.router.navigate(['/screens/package-management/packages']);
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.BIN_MAPPING_FAILED);
      let desc = this.translateService.instant(this.BIN_FAILED_DUE_TO, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }

  /**
   * Method to handle binary form submit
   */
  binaryMappingSubmit() {
    const updated_please_fill_details = this.translateService.instant(this.PLEASE_FILL_DETAILS);
    const updated_please = this.translateService.instant(this.PLEASE);

    console.log("check newSWPkgForm - ", this.newSWPkgForm);
    this.binaryFileFormSubmit = true;
    this.newSWPkgForm.markAllAsTouched();
    const formValues = this.newSWPkgForm.value;
    const isFormDataMissing = this.binaryMappingFormValidate();
    if(isFormDataMissing) {
      this.intercom.showToaster(updated_please_fill_details, `${updated_please} ${isFormDataMissing}`, TOASTER_TYPES.ERROR);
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
/*
    // jscpd:ignore-end
  */


