import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import  moment from 'moment';

// const moment = moment_;

@Component({
  selector: 'lib-config-table-details',
  templateUrl: './config-table-details.component.html',
  styleUrls: ['./config-table-details.component.scss']
})
export class ConfigTableDetailsComponent implements OnInit {
  contentOptions = {
    createBtn: 'Upload Table Packages',
    cancleBtn: '',
    tab: ['Package Details'],
    onCancleClicked: () => { },
  };

  innerDisplayedColumns = ['Table File Name', 'Version Nubmer'];
  displayedColumns: string[] = ['SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.NAME', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.TARGET_DEVICE_TYPE', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.EFFECTIVE_DATE', 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.CREATED_BY'];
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
  breadHeight = 0;

  ngOnInit(): void {
    console.log('param map ', this.route.queryParams);
    this.route.queryParams.subscribe(queryParams => {
      this.id = queryParams.id;
    });
    this.breadHeight = this.intercom.getPersist('breadHeight');
    this.getContentData();
    this.getPackageData();
    this.intercom.setSelectedModule('campaign-mgmt');
  }

  onPackageClicked() {
    this.router.navigateByUrl('/screens/remote-software-management/upload-table-package');
  }

  getPackageData() {
    const selectedPackage = this.intercom.getPersist('selectedPackage');
    if (selectedPackage) {
      console.log('sw data', selectedPackage);
      this.dataSource.data = [{
        Name: selectedPackage.Name,
        'Target Device Type': selectedPackage['Target Device Type'],
        'Effective Date': moment(new Date(selectedPackage['Effective Date'])).format('MMM d, y, h:mm:ss A'),
        'Created By': selectedPackage['Created By'],
        children: []
      }];
    }
  }

  getContentData() {
    this.contentDataMappingResourceService
      .getAllContentVersionByPackageVersionIdUsingGET(this.id)
      .subscribe(
        (data: any) => {
          console.log('contebt data', data);
          const children = data.content.map(x => {
            return {
              'TABLE FILE NAME' : x.fileName,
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
