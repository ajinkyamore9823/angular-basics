// import { Component, OnInit } from '@angular/core';
// import { MatTableDataSource } from '@angular/material/table';
// import { ActivatedRoute, Router } from '@angular/router';
// import { PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
// import { IntercomService } from 'common-lib';
// import { ContentDataMappingResourceService } from 'api-lib';
// import * as moment_ from 'moment';

// const moment = moment_;

// @Component({
//   selector: 'lib-packages-details',
//   templateUrl: './packages-details.component.html',
//   styleUrls: ['./packages-details.component.css']
// })
// export class PackagesDetailsComponent implements OnInit {
//   contentOptions = {
//     createBtn: 'New Package',
//     cancleBtn: '',
//     tab: ['Package Details'],
//     onCancleClicked: () => { },
//   };

//   innerDisplayedColumns = ['Component File Name', 'Version No.'];
//   displayedColumns: string[] = ['Name', 'Description', 'Target Device', 'Effective Date', 'Upload Information'];
//   innerDataSource = [];
//   dataSource = new MatTableDataSource<any>();

//   constructor(
//     public intercom: IntercomService,
//     public router: Router,
//     public packageDataService: PackageDataResourceService,
//     public packageService: PackageVersionResourceService,
//     private contentDataMappingResourceService: ContentDataMappingResourceService,
//     private route: ActivatedRoute
//   ) { }

//   id: any;
//   breadHeight = 0;

//   ngOnInit(): void {
//     this.id = this.route.snapshot.paramMap.get('id');
//     this.getContentData();
//     this.getPackageData();
//     this.intercom.setSelectedModule('software-mgmt');
//     this.breadHeight = this.intercom.getPersist('breadHeight');
//   }

//   onPackageClicked() {
//     this.router.navigateByUrl('/screens/remote-software-managements/new');
//   }

//   getPackageData() {
//     const selectedPackage = this.intercom.getPersist('selectedPackage');
//     console.log('selectedPackage', selectedPackage);
//     // Reuse the data from listing API
//     this.dataSource.data = [{
//       Name: selectedPackage.Name,
//       Description: selectedPackage.Description,
//       'Target Device': selectedPackage['Target Device'],
//       'Effective Date': moment(new Date(selectedPackage['Effective Date'])).format('MMM d, y, h:mm:ss A'),
//       'Upload Information': selectedPackage['Upload Information'],
//       children: []
//     }];
//   }

//   getContentData() {
//     this.contentDataMappingResourceService
//       .getAllContentVersionByPackageVersionIdUsingGET(this.id)
//       .subscribe(
//         (data: any) => {
//           console.log('contebt data', data);
//           const children = data.content.map(x => {
//             return {
//               'COMPONENT FILE NAME' : x.fileName,
//               'VERSION NUMBER': x.version,
//             };
//           });
//           this.dataSource.data = [{
//             ...this.dataSource.data[0],
//             children
//           }];
//       });
//   }

// }
