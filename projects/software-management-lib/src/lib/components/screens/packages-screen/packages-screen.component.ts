import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import * as moment_ from 'moment';

import { TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss']
})
export class PackagesScreenComponent implements OnInit {
  displayedColumns: string[] = ['Name', 'Description', 'Target Device', 'Effective Date', 'Upload Information'];
  moment: any = moment_;
  dataSource = new MatTableDataSource<any>();
  selectedDevice;
  content;
  PAGES = 1;
  PER_PAGE = 10;
  selectedRow = null;

  constructor(
    private router: Router,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService,
    public packageService: PackageVersionResourceService
  ) { }

  onPackageClicked() {
    this.router.navigateByUrl('/screens/software-management/new');
  }

  showCalender(element) {
    if (this.selectedRow === element) { 
      this.showC = element
    }
  }

  showC = false

  ngOnInit(): void {
    this.getPackageData();
    this.intercom.setSelectedModule('software-mgmt');
    this.getPackageData();
  }

  afterPageSelected(page) {
    console.log(page);
  }

  onAddToCampaignClicked() {
    this.intercom.showToaster(' ', 'Thank you for adding the package for campaign creation. This feature is not available right now, This will be available super soon! Thanks you !', TOASTER_TYPES.ERROR)
  }

  onExternalLinkClicked(element) {
  this.router.navigateByUrl(`/screens/software-management/details/${element['Id']}`)
  }

  mouseEnter(row) {
    console.log('Row: ', row);
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }

  getPackageData() {
    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any).subscribe((data: any) => {
      console.log('sw data', data);
      this.dataSource.data = data.content.map(x => {
        return {
          Name: x.title,
          Description: x.description || x.targetType,
          'Target Device': x.target,
          'Effective Date': x.activationTime,
          'Upload Information': x.uploadInformation || x.version,
          Id : x.packageDataId
        };
      });
    });
  }

}
