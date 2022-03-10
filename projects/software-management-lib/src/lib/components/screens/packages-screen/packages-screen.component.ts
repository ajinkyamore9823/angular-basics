import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService } from 'api-lib';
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
    private intercom: IntercomService,
    private packageService: PackageVersionResourceService
  ) { }

  createNewPackage() {
    this.router.navigateByUrl('/screens/software-management/new');
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule('software-mgmt');
    this.dataSource.data = [

    ];
    this.getPackageData()
  }

  afterPageSelected(page) {
    console.log(page);
  }

  getPackageData() {
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST({ "filter_criteria": "{\"content_type\":\"SOFTWARE\"}" } as any).subscribe((data: any) => {
      this.dataSource.data = data.content.map(x => {
        console.log(x)
        return {
          Name: x.title,
          Description: x.description || x.targetType,
          TargetDevice: x.targetType,
          EffectiveDate: x.activationTime,
          UploadInformation: x.createdBy || x.version
        }
      });
      console.log("sw data", data, this.dataSource.data);

    })
  }


}
