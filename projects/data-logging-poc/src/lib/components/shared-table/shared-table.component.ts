import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService } from 'api-lib-poc';
import { emailValidator, ErrorHandlingService } from 'common-lib';
import * as moment_ from 'moment';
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
export class SharedTableComponent implements OnInit, OnChanges {
  constructor(public deviceTypeController: DeviceTypeControllerService, public errorHandlingService: ErrorHandlingService) { }
  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue: any;
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  @Output() contentOptionValue: EventEmitter<any> = new EventEmitter();
  @Input() versionNumber: any;
  innerDisplayedColumns = ['Table File Name', 'Version Number'];
  @Input() displayedColumns = ['CONFIGURATION PACKAGE MANIFEST FILE', 'VERSION NUMBER', 'DATE'];
  public expandedElement: any;
  @Input() tabs = ['Configuration Tables', 'Upload File'];
  @Input() activeTab = 'Configuration Tables';
  @Input() fileData: any;
  @Input() fileName: any;
  updateUserForm: UntypedFormGroup;
  @Input('deviceType') deviceType: string;
  @Input() deviceTypeId: any;
  @Input() isDisabled: boolean;
  @Input() contentOptions: any = {};
  @Input() formData: any = {
    title: '',
    target: '',
    description: '',
    deviceType: '',
    activationDate: null
  };
  isCompValid: boolean = true;
  public newConfigTblPkgForm: UntypedFormGroup;
  deviceTypeOptions = [];
  showC = false;
  selectedDate = null;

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
    this.checkPageValidation({ createBtn: 'Upload' });
  }
  ngOnChanges(p0: any) {
    if (this.formData) {
      this.deviceType = this.formData.metaData.hardwareType;
      console.log(this.deviceType, 'formdata changed', this.formData);
      this.formDataChanged.emit(this.formData);
    }
  }

  ngOnInit(): void {
    this.newConfigTblPkgForm = new UntypedFormGroup({
      swName: new UntypedFormControl(null),
      description: new UntypedFormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
    });
    this.newConfigTblPkgForm.get('swName').setValue(this.fileData);
    this.fileName = this.fileData;
    this.formData.title = this.fileName;
    this.deviceTypeController.getDeviceTypesUsingGET()?.subscribe?.((resp: any) => {
      this.deviceTypeOptions = [...resp.content];
      this.deviceTypeOptions[this.deviceTypeOptions.findIndex(d => d['deviceType'] == this.deviceType)];

    });
    this.showC = false;
  }

  updateUser() { }

  selectedTab(tab) { this.activeTab = tab; }

  onUploadClicked() { }

  afterSelectingDeviceType(data) {
    console.log('data from shared', data);
    this.formData.hardwareType = data.deviceType;
    this.formData.deviceType = data.deviceType;
    this.formData.activationDate = data.selectedDate;
    this.formData.deviceTypeId = data.deviceTypeId;
    this.checkPageValidation({ createBtn: 'Upload' });
  }

  checkPageValidation(data: any) {
    if (this.newConfigTblPkgForm?.valid && this.selectedDate && this.formData.deviceType && data.createBtn == 'Upload') {
      this.isDisabled = false;
      this.contentOptions.createBtn = 'Upload';
    }
    else {
      this.isDisabled = true;
      this.contentOptions.createBtn = 'Upload';
    }
    if (Object.keys(data).length > 0 && data.createBtn == 'Next') {
      this.isDisabled = false;
      this.contentOptions.createBtn = 'Next';
      this.contentOptionValue.emit({ ...this.contentOptions });
    }
    this.contentOptions.isDisabled = this.isDisabled;
    this.contentOptionValue.emit({ ...this.contentOptions });
  }

  checkTabAfterValue(createDBtn) {
    this.checkPageValidation(createDBtn);
  }
  callShLib() {
    this.child.selectTab(1);
    this.forBtnValue.changeTab();
  }

}
