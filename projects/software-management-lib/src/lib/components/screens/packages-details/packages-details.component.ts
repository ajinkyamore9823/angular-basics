/*
     // jscpd:ignore-start
   */
import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import  moment from 'moment';

// const moment = moment_;

@Component({
  selector: 'lib-packages-details',
  templateUrl: './packages-details.component.html',
  styleUrls: ['./packages-details.component.css']
})
 /*
    // jscpd:ignore-end
  */
export class PackagesDetailsComponent implements OnInit {

  NEW_PKG = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.NEW_PKG';
  PKG_DETAILS = 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.PKG_DETAILS';

  contentOptions = {
    createBtn: this.NEW_PKG,
    cancleBtn: '',
    tab: [this.PKG_DETAILS],
    onCancleClicked: () => { },
  };

   /*
    // jscpd:ignore-start
  */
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
  breadHeight = 0;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getContentData();
    this.getPackageData();
    this.intercom.setSelectedModule('software-mgmt');
    this.breadHeight = this.intercom.getPersist('breadHeight');
  }
 /*
    // jscpd:ignore-end
  */
 
  onPackageClicked() {
    this.router.navigateByUrl('/screens/remote-software-managements/new');
  }

  getPackageData() {
    const selectedPackage = this.intercom.getPersist('selectedPackage');
    this.dataSource.data = [{
      'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.NAME': selectedPackage.Name,
      'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.DESCRIPTION': selectedPackage.Description,
      'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.TARGET_DEVICE': selectedPackage['Target Device'],
      'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.EFFECTIVE_DATE': moment(new Date(selectedPackage['Effective Date'])).format('MMM d, y, h:mm:ss A'),
      'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DETAILS.UPLOAD_INFORMATION': selectedPackage['Upload Information'],
      children: []
    }];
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
