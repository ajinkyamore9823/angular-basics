import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnChanges, OnInit, Output, ViewChildren, EventEmitter } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DeviceTypeControllerService } from 'api-lib';
import { emailValidator, ErrorHandlingService } from 'common-lib';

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

  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  // public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  innerDisplayedColumns = ['Component File Name', 'Version No'];
  @Input() displayedColumns = ['SOFTWARE MANIFEST FILE', 'VERSION NUMBER', 'COMPONENT COUNT'];
  public expandedElement: any;
  @Input() tabs = ['Package Components', 'Upload File'];
  @Input() activeTab = 'Package Components';
  @Input() fileData: any;
  updateUserForm: FormGroup;

  constructor(public deviceTypeController: DeviceTypeControllerService, public errorHandlingService: ErrorHandlingService) { }

  dummyData = {
    'SOFTWARE MANIFEST FILE': 'keys-4-11-test-ncs_OpSoftwareManifest.xml',
    'VERSION NUMBER': '04.11',
    'COMPONENT COUNT': 2,
    'Package Components': [
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' },
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' },
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' }
    ],
    'Upload File': [{ 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' }, ]
  };

formData = {
  title : '',
  target : '',
  description : '',
  activationDate : new Date()
};

deviceType;
deviceTypeOptions = [];

  toggleRow(element: any) {
    this.expandedElement = this.expandedElement === element ? null : element;
    const filteredData = this.fileData.filter((x: any) => {
      if (x.OpSoftwareManifestCollection.OpSoftwareManifest['component-file-name'] === element['SOFTWARE MANIFEST FILE']) {
        return x;
      }
    });
    this.innerDataSource =  this.fileData[0]?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map((x: any) => {
      return {'Component File Name' : x['component-file-name'], 'Version No' : x['version-number']};
    });
    console.log('selected element', element, filteredData, this.innerDataSource);
   }
  getColumn(c) {
    return c.replace(/ /g, '');
  }

  afterSelectingDeviceType(data) {

  }

ngOnChanges() {
  if (this.formData) {
    console.log('formdata changed', this.formData);
    this.formDataChanged.emit(this.formData);
  }
}

  ngOnInit(): void {
    this.deviceTypeController.getDeviceTypesUsingGET(1, 100).subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content;
    });
    // if (!this.dataSource) {
    //   this.dataSource = [];
    //   this.innerDataSource = [{ ...this.dummyData }]
    //   for (let index = 0; index < 20; index++) {
    //     this.dataSource.push({ ...this.dummyData });
    //   }
    // }
    this.updateUserForm = new FormGroup({
      softwarePackageName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null,
        [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNo: new FormControl(null, [Validators.maxLength(10), Validators.minLength(3)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png',
        [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      roles: new FormControl(''),
      customers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
  }
  updateUser() { }
  selectedTab(tab) {
    this.activeTab = tab;
    // let filteredData = this.fileData.filter((x:any)=>{
    //   if(x.OpSoftwareManifestCollection.OpSoftwareManifest['component-file-name'] === element['SOFTWARE MANIFEST FILE']){
    //     return x;
    //   }
    // })
    // this.innerDataSource =  this.fileData[0]?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map((x:any)=>{
    //   return {'Component File Name' : x['component-file-name'], 'Version No' : x['version-number']}
    // });
    // console.log("selected element",element,filteredData,this.innerDataSource)
  }

  onUploadClicked() {

  }

}
