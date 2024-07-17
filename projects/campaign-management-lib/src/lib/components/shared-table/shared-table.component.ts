import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter, ViewChild, OnDestroy } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService } from 'api-lib';
import { emailValidator, ErrorHandlingService } from 'common-lib';
import * as moment_ from 'moment';
import { Subscription } from 'rxjs';
import { IntercomService } from 'common-lib';

/*
    // jscpd:ignore-start
  */
const moment = moment_;


@Component({
  selector: 'lib-shared-table',
  templateUrl: './shared-table.component.html',
  styleUrls: ['./shared-table.component.scss'],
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
export class SharedTableComponent implements OnInit, OnChanges, OnDestroy {
  constructor(public deviceTypeController: DeviceTypeControllerService, public errorHandlingService: ErrorHandlingService,    private intercom: IntercomService,
  ) { }
  /*
    // jscpd:ignore-end
  */
  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue : any;

  /*
    // jscpd:ignore-start
  */
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  @Output() contentOptionValue: EventEmitter<any> = new EventEmitter();
  @Input() versionNumber : any;
  innerDisplayedColumns = ['Table File Name', 'Version Number'];
  /*
    // jscpd:ignore-end
  */
  @Input() displayedColumns = ['CONFIGURATION PACKAGE MANIFEST FILE', 'VERSION NUMBER', 'DATE'];
  public expandedElement: any;
  @Input() tabs = ['Configuration Tables', 'Upload File'];
  @Input() activeTab = 'Configuration Tables';
  @Input() fileData: any;
  @Input() fileName: any;
  updateUserForm: UntypedFormGroup;
  @Input('deviceType') deviceType: string;
  @Input() deviceTypeId: any;
  @Input() isDisabled : boolean;
  @Input() contentOptions : any = {};
  @Input() formData: any = {
    title: '',
    target: '',
    description: '',
    deviceType: '',
    activationDate: null
  };
  isCompValid : boolean = true;

  public newConfigTblPkgForm: UntypedFormGroup;
  deviceTypeOptions = [];
  showC = false;
   /*
    // jscpd:ignore-start
  */
  selectedDate = null;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  toggleRow(element: any) {
    this.expandedElement = this.expandedElement === element ? null : element;
    const filteredData = this.fileData.filter((x: any) => {
      if (x.OpSoftwareManifestCollection.OpSoftwareManifest['component-file-name'] === element['CONFIGURATION PACKAGE MANIFEST FILE']) {
        return x;
      }
    });
    this.innerDataSource = this.fileData[0]?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map((x: any) => {
      return { 'Table File Name': x['component-file-name'], 'Version Number': x['version-number'] };
    });
    console.log('selected element', element, filteredData, this.innerDataSource);
  }
  /*
    // jscpd:ignore-end
  */
 
  getColumn(c) {
    return c.replace(/ /g, '');
  }

  showCalender() {
    console.log('this.showC is', this.showC);
    this.showC = !this.showC;
    console.log('this.showC is', this.showC);
  }

  afterDateSelected(date) {
    this.selectedDate = date;
    this.formData.activationDate = date;
    this.checkPageValidation({createBtn: 'Upload'});
  }
  ngOnChanges() {
    if (this.formData) {
      this.deviceType = this.formData.metaData.hardwareType;
      console.log(this.deviceType, 'formdata changed', this.formData);
      this.formDataChanged.emit(this.formData);
    }
    console.log('date from shared',this.newConfigTblPkgForm);
    console.log('date from shared1',this.newConfigTblPkgForm.controls.selectedDate.value);
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }
  ngOnInit(): void {
    this.newConfigTblPkgForm = new UntypedFormGroup({
      swName: new UntypedFormControl(null),
      description: new UntypedFormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
    });
    // this.newConfigTblPkgForm.markAllAsTouched();
    this.newConfigTblPkgForm.get('swName').setValue(this.fileData);
    console.log(this.deviceType, this.deviceTypeId , "datasource>>>>>>>>>>.",this.dataSource, this.fileName, this.fileData);
    this.fileName = this.fileData;
    this.formData.title = this.fileName;//this.dataSource.data[0]['CONFIGURATION PACKAGE MANIFEST FILENAME'];
    console.log('Form title used', this.formData.title, this.deviceType);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      if (this.selectedCustomerId) {
    this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId,1, 1000).subscribe((resp: any) => {
      console.log('resp', resp);
      this.deviceTypeOptions = [...resp.content];
      this.deviceTypeOptions[this.deviceTypeOptions.findIndex(d => d['deviceType'] == this.deviceType)];
      console.log('deviceTypeOptions', this.deviceTypeOptions[0]);
      console.log('device type from file.....', this.deviceType);
      // if(this.deviceType){
      //   this.deviceType = this.deviceType;
      // }
    });
  }
});
    this.showC = false;
  }
  updateUser() { }
  selectedTab(tab) { this.activeTab = tab; }

  onUploadClicked() { }

  afterSelectingDeviceType(data) {
    console.log('data from shared',data);
    this.formData.hardwareType = data.deviceType;
    this.formData.deviceType = data.deviceType; // name
    this.formData.activationDate = data.selectedDate;
    this.formData.deviceTypeId = data.deviceTypeId;
    this.checkPageValidation({createBtn: 'Upload'});
  }

  /*
    // jscpd:ignore-start
*/
  checkPageValidation(data:any) {
    if (this.newConfigTblPkgForm.valid && this.selectedDate && this.formData.deviceType && data.createBtn == 'Upload') {
      this.isDisabled = false;
      this.contentOptions.createBtn = 'Upload';
    }
    else {
      this.isDisabled = true;
      this.contentOptions.createBtn = 'Upload';
    }
    if(Object.keys(data).length > 0 && data.createBtn == 'Next' ){
      this.isDisabled = false;  
      this.contentOptions.createBtn = 'Next';
      this.contentOptionValue.emit({...this.contentOptions});
      //this.child.selectTab(1);   
      //this.forBtnValue.changeTab();
    }
    this.contentOptions.isDisabled = this.isDisabled;
    this.contentOptionValue.emit({...this.contentOptions});
     }
     /*
    // jscpd:ignore-end
  */

     checkTabAfterValue(createDBtn){   
      this.checkPageValidation(createDBtn);
      // this.contentOptions.createBtn = createDBtn.createBtn
      // this.contentOptions.isDisabled = createDBtn.isDisabled
      //this.contentOptionValue.emit({isDisabled :createDBtn.isDisabled, createBtn: createDBtn.createBtn});
        //console.log('tabsss',this.contentOptions);
    }
    callShLib(){
      this.child.selectTab(1);   
      this.forBtnValue.changeTab();
    }

}
