import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { ErrorHandlingService, IntercomService } from 'common-lib';

@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.css']
})
export class PackagesScreenComponent implements OnInit {

  contentOptions = {
    createBtn: 'New Package',
    cancleBtn: '',
    tab: ['Packages'],
    onCreateClicked: this.createNewPackage.bind(this),
    onCancleClicked: () => { },
  };

  displayedColumns: string[] = ['Name', 'Description', 'Target Device', 'Effective Date', 'Upload Information'];

  dataSource = new MatTableDataSource<any>();
  selectedDevice;
  content;

  constructor(
    private router: Router,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService
  ) { }

  createNewPackage() {
    this.router.navigateByUrl('/screens/software-management/new');
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule('software-mgmt');
    this.dataSource.data = [
      { Name: 783, Description: 'asd234sdwe', 'Target Device': 'Target', 'Effective Date': new Date(), 'Upload Information': 'Joe Allen' }
    ];
  }

  afterPageSelected(page) {
    console.log(page);
  }

}
