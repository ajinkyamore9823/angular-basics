import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';

@Component({
  selector: 'lib-packages-details',
  templateUrl: './packages-details.component.html',
  styleUrls: ['./packages-details.component.css']
})
export class PackagesDetailsComponent implements OnInit {
  contentOptions = {
    createBtn: 'New Package',
    cancleBtn: '',
    tab: ['Package Details'],
    onCancleClicked: () => { },
  };

  innerDisplayedColumns = ['Component File Name', 'Version No.'];
  displayedColumns: string[] = ['Name', 'Description', 'Target Device', 'Effective Date', 'Upload Information'];
  innerDataSource = [];
  dataSource = new MatTableDataSource<any>();

  constructor(
    public intercom: IntercomService,
    public router: Router,
    public packageDataService: PackageDataResourceService,
    public packageService: PackageVersionResourceService,
    private contentDataMappingResourceService: ContentDataMappingResourceService,
    private route: ActivatedRoute
  ) { }

  id: any;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getContentData();
    this.getPackageData();
    this.intercom.setSelectedModule('software-mgmt');
  }

  onPackageClicked() {
    this.router.navigateByUrl('/screens/software-management/new');
  }

  getPackageData() {
    const selectedPackage = this.intercom.getPersist('selectedPackage');
    this.packageDataService.getPackageDataByIdUsingGET(selectedPackage.data.packageDataId).subscribe((data: any) => {
      console.log('sw data', data);
      this.dataSource.data = [{
        Name: data.title,
        Description: data.description,
        'Target Device': data.target,
        'Effective Date': data.activationTime,
        'Upload Information': data.uploadedBy,
        children: []
      }];
    });
  }

  getContentData() {
    this.contentDataMappingResourceService
      .getAllContentVersionByPackageVersionIdUsingGET(this.id)
      .subscribe(
        (data: any) => {
          console.log('contebt data', data);
          const children = data.content.map(x => {
            return {
              'COMPONENT FILE NAME' : x.fileName,
              'VERSION NUMBER': x.version,
            };
          });
          this.dataSource.data = [{
            ...this.dataSource.data[0],
            children
          }];
      });
  }

}
