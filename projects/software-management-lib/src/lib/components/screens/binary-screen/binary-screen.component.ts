import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService } from 'api-lib';
import { emailValidator, ErrorHandlingService,PopupComponent } from 'common-lib';
import * as moment_ from 'moment';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { BinaryPopupComponent } from '../binary-popup/binary-popup.component';
import { AbstractControl } from '@angular/forms';




const moment = moment_;

@Component({
  selector: 'lib-binary-screen',
  templateUrl: './binary-screen.component.html',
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

export class BinaryScreenComponent implements OnInit {
  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue: any;


  constructor(public deviceTypeController: DeviceTypeControllerService, public errorHandlingService: ErrorHandlingService,private router: Router,    private dialog: MatDialog,
    ) { }


  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  @Output() contentOptionValue: EventEmitter<any> = new EventEmitter();
  @Input() versionNumber: any;

  innerDisplayedColumns = ['Component File Name', 'Version No'];

  @Input() displayedColumns = ['SOFTWARE MANIFEST FILE', 'VERSION NUMBER', 'COMPONENT COUNT'];

  public expandedElement: any;

  @Input() tabs = ['Package Components', 'Upload File'];
  @Input() activeTab = 'Package Components';
  @Input() fileData: any;

  updateUserForm: FormGroup;
  public newSWPkgForm: FormGroup;
  deciveType: any;
  isCompValid: boolean = true;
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

  contentOptions = {
    createBtn: 'Create',
    cancleBtn: 'Cancel',
    tab: ['Binary File'],
    onCreateClicked: this.startUploadFlow.bind(this),
    onCancleClicked: this.goBack.bind(this),
    // isDisabled : this.isDisabled
  };

  deviceType;
  deviceTypeOptions = [];
  showC = false;
  selectedDate = null;
  selectedTime = null;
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
    this.router.navigateByUrl('/screens/software-management/packages');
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
    this.formData.activationDate = date;
    console.log('selected--', this.selectedDate);
    console.log('newSWPkgForm', this.newSWPkgForm);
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

  ngOnChanges() {
    if (this.formData) {
      console.log('formdata changed', this.formData);
      this.formDataChanged.emit(this.formData);
    }
    this.showC = false;
  }

  ngOnInit(): void {
    this.newSWPkgForm = new FormGroup({
      swName: new FormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),
      description: new FormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
      esTime: new FormControl(null, [this.estimateTimeValidator]),

    });
    console.log("datasource>>>>>>>>>>.", this.dataSource)
    this.deviceTypeController.getDeviceTypesUsingGET(1, 1000).subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content.map((option: any) => ({

        ...option,

        deviceOptions: option.deviceType + '  -  ' + option.deviceTypeName + '  -  ' + option.protocolSupport.protocolName,

      }));

    });

    // console.log("datasource>>>>>>>>>>.", this.dataSource)

    // this.deviceTypeController.getDeviceTypesUsingGET(1, 1000).subscribe((resp: any) => {

    //   this.deviceTypeOptions = resp.content;

    // })

    this.showC = false;
  }


  createPackage() {
    console.log('clicked');
  }

  updateUser() { }


  selectedTab(tab) {
    this.activeTab = tab;
    this.newSWPkgForm.markAsUntouched();
  }



  // this.newSWPkgForm.reset(); }

  onUploadClicked() { }


  afterSelectingDeviceType(data) {
    console.log(data);
    this.formData.hardwareType = data.deviceType;
    this.formData.deviceType = data.deviceType; // name
    this.formData.deviceTypeId = data.deviceTypeId;
    // this.checkPageValidation({ createBtn: 'Upload' });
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

  startUploadFlow() {
    const dialogRef = this.dialog.open(BinaryPopupComponent, {
      data: {
        title: 'com.gm.fueltracker...',
        percent : '60%',
        description: 'Binary Mapping in progress. Please wait...',
        progressTitle: '60%',
        showLoading: true,
      }
    });
    setTimeout(() => {
      // this.loading = false;
      dialogRef.close();
    }, 1000);
    dialogRef.disableClose = true;
    dialogRef.afterClosed().subscribe(() => {
      const secondDialogRef = this.dialog.open(PopupComponent, {
        data: {
          description: 'Your binary file has been uploaded successfully',
                  }
      });
      secondDialogRef.disableClose = true;
    secondDialogRef.afterClosed().subscribe(() => {
      this.router.navigateByUrl('/screens/software-management/packages');
    });

  });
    console.log('form clear no error');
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

