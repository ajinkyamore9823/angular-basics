import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit, ViewChildren } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { emailValidator, ErrorHandlingService } from 'common-lib';

@Component({
  selector: 'lib-shared-table',
  templateUrl: './shared-table.component.html',
  styleUrls: ['./shared-table.component.css'],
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
export class SharedTableComponent implements OnInit {

  @ViewChildren('innerTables') innerTables: any;
  @Input() mainDataSource: any;
  @Input() innerDataSource: any;

  // public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  @Input() innerDisplayedColumns = ['Component File Name', 'Version No', 'Activation Time'];
  @Input() mainDisplayedColumns = ['SOFTWARE MANIFEST FILE', 'VERSION NUMBER', 'COMPONENT COUNT'];
  public expandedElement: any;
  @Input() tabs = ['Package Components', 'Upload File'];
  @Input() activeTab = 'Package Components';
  updateUserForm: FormGroup;
  constructor(public errorHandlingService: ErrorHandlingService) { }

  dummyData = {
    'SOFTWARE MANIFEST FILE': 'keys-4-11-test-ncs_OpSoftwareManifest.xml',
    'VERSION NUMBER': '04.11',
    'COMPONENT COUNT': 2,
    'Package Components': [
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' },
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' },
      { 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' }
    ],
    'Upload File': [{ 'COMPONENT FILE NAME': 'Config table Download accepted', 'VERSION NUMBER': '04.11' },]
  }
  toggleRow(element: any) {
    this.expandedElement = this.expandedElement === element ? null : element;
  }
  getColumn(c) {
    return c.replace(/ /g, '')
  }

  ngOnInit(): void {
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
    console.log(this.activeTab)
  }

}
