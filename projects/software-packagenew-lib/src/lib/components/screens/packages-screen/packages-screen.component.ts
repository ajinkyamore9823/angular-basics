
// import { ChangeDetectorRef, Component, OnInit, Renderer2 } from '@angular/core';

// import { MatTableDataSource } from '@angular/material/table';

// import { Router } from '@angular/router';

// import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageVersionFilterDTO, PackageDataResourceService } from 'api-lib';

// import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';

// import * as moment_ from 'moment';

// import { TOASTER_TYPES } from 'common-lib';

// import { HttpErrorResponse } from '@angular/common/http';



// @Component({

//   selector: 'lib-packages-screen',

//   templateUrl: './packages-screen.component.html',

//   styleUrls: ['./packages-screen.component.scss']

// })

// export class PackagesScreenComponent implements OnInit {



//   constructor(

//     private router: Router,

//     public errorHandlingService: ErrorHandlingService,

//     private intercom: IntercomService,

//     public packageService: PackageVersionResourceService,

//     public packageDataService: PackageDataResourceService,

//     private renderer: Renderer2,

//     public deviceControllerService: DeviceControllerService,

//     public fileUploadRequestService: FileUploadRequestResourceService,

//     private cdRef: ChangeDetectorRef

//   ) { }



//   displayedColumns: string[] = ['Name', 'Description', 'Device Type', 'Effective Date', 'Upload Information', ' ', 'Actions'];

//   moment: any = moment_;

//   dataSource = [];

//   dataSource1 = [];

//   selectedDevice;

//   content;

//   CURR_PAGE = 1;

//   PAGES = 1;

//   PER_PAGE = 10;

//   selectedRow = null;

//   show: number = 0;

//   isCompValid: boolean = true;

//   showC = false;

//   isDesc: boolean = false;

//   breadHeight = 0;

//   deviceData: any = [];

//   packageName = '';

//   selectedPageSize: number = 10;
//   pageSizeOptions = [
//     {
//       value: "5"
//     },
//     {
//       value: "10"
//     },
//     {
//       value: "15"
//     },
//     {
//       value: "20"
//     },
//     {
//       value: "25"
//     }
//   ];

//   searchQuery: string = '';
//   totalPackage = 0;




//   onPackageClicked() {

//     this.router.navigateByUrl('/screens/remote-software-managements/new');

//   }



//   showCalender(element) {

//     if (this.selectedRow === element) {

//       this.show = element.Id;

//     } else {

//       this.show = 0;

//     }

//   }



//   ngOnInit(): void {



//     this.intercom.setSelectedModule('software-pckg');

//     this.getPackageData();

//     this.breadHeight = this.intercom.getPersist('breadHeight');

//   }







//   onApproveClicked(packageVersion: any) {

//     console.log('Approving package version...');

//     const packageDataId = packageVersion.Id;







//     this.packageDataService.updatePackageDataStatusUsingPUT(packageDataId, 'approved')

//       .subscribe(

//         (response: any) => {

//           console.log('Package version approval response:', response);

//           console.log('Response Type:', typeof response);

//           this.dataSource[0] = this.dataSource[0].filter(x => x.Id != packageVersion.Id);



//         },

//         (error) => {

//           console.error('Error occurred while approving package version:', error);

//           console.log('Inside error callback');

//           if (error instanceof HttpErrorResponse) {

//             console.log('HttpErrorResponse:', error);

//             console.log('Status:', error.status);

//             console.log('Status Text:', error.statusText);

//             console.log('Response Body:', error.error);

//           }

//           // Handle the error or show an error message to the user if necessary.

//         },

//         () => {

//           console.log('Subscription completed.'); // This will be printed if the subscription is completed successfully.

//         }

//       );



//     console.log('After subscription');

//   }









//   onRejectClicked(packageVersion: any) {

//     console.log('Rejecting package version...');

//     const packageDataId = packageVersion.Id;



//     console.log('Before subscription');

//     this.packageDataService.updatePackageDataStatusUsingPUT(packageDataId, 'rejected')

//       .subscribe(

//         (response: any) => {

//           console.log('Package version rejection response:', response);

//           console.log('Response Type:', typeof response);

//           this.dataSource[0] = this.dataSource[0].filter(x => x.Id != packageVersion.Id);





//         },

//         (error) => {

//           console.error('Error occurred while rejecting package version:', error);

//           console.log('Inside error callback');

//           if (error instanceof HttpErrorResponse) {

//             console.log('HttpErrorResponse:', error);

//             console.log('Status:', error.status);

//             console.log('Status Text:', error.statusText);

//             console.log('Response Body:', error.error);

//           }

//           // Handle the error or show an error message to the user if necessary.

//         },

//         () => {

//           console.log('Subscription completed.'); // This will be printed if the subscription is completed successfully.

//         }

//       );



//     console.log('After subscription');

//   }





//   afterPageSelected(page) {

//     console.log(page);

//     this.CURR_PAGE = page;

//   }



//   onAddToCampaignClicked() {

//     this.intercom

//       .showToaster(

//         ' ',

//         `Thank you for adding the package for campaign creation.

//          This feature is not available right now,

//          This will be available super soon! Thanks you !`,

//         TOASTER_TYPES.ERROR);

//   }



//   onExternalLinkClicked(element) {

//     console.log(element);

//     this.intercom.setPersist('selectedPackage', element);

//     this.router.navigateByUrl(`/screens/software-packagenew/details/${element.Id}`);

//   }



//   mouseEnter(row) {

//     this.selectedRow = row;

//   }



//   mouseLeave(row) {

//     this.selectedRow = null;

//   }

//   getPackageData() {
//     const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
//     const packageApprovalStatus = 'pending';
//     this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any, packageApprovalStatus, 0, 1000).subscribe(
//       (data: any) => {
//         console.log('Raw API Response:', data); // Log the raw API response
//         this.content = data.content.map(x => {
//           return {
//             Name: x.title,
//             Description: x.description || x.targetType,
//             'Device Type': x.targetType,
//             'Effective Date': x.activationTime,
//             'Upload Information': x.uploadInformation || x.version,
//             Id: x.packageDataId,
//             data: x
//           };
//         });
//         this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
//         this.dataSource1 = this.content; // Stored for sorting
//         this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
//         this.PAGES = this.dataSource.length;
//         this.totalPackage = this.content.length;
//       });
//   }

//   sort(property) {
//     this.isDesc = !this.isDesc;
//     let direction = this.isDesc ? 1 : -1;
//     if (property === 'DATE') {
//       this.content.sort((a, b) => {
//         let aDate = new Date(a['Effective Date']).toISOString();
//         let bDate = new Date(b['Effective Date']).toISOString();
//         return direction * aDate.localeCompare(bDate);
//       });
//     } else {
//       this.content.sort((a, b) => {
//         return direction * (a[property].localeCompare(b[property]));
//       });
//     }
//     this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
//   }

//   afterDateSelected(event: any) {
//     let payload = {
//       "activationTime": event,//event+"T18:12:05.415Z",
//       "description": this.selectedRow.Description,
//       "packageVersionId": this.selectedRow.Id
//     }

//     this.packageService.updatePackageVersionUsingPUT(payload).subscribe(data => {
//       this.intercom
//         .showToaster(
//           'Packge Version Updated',
//           `The package activation date updated successfully`,
//           TOASTER_TYPES.SUCCESS);
//       this.show = 0;
//       this.getPackageData();
//     }, error => {
//       this.intercom
//         .showToaster(
//           'Packge Version Update',
//           `The package activation date update failed`,
//           TOASTER_TYPES.ERROR);
//     });
//   }

//   closeCalc(event: any) {
//     this.show = 0;
//   }

//   getDevicesWithPkgVersionId(element) {
//     this.packageName = element.Name;
//     const selectedCustomer = this.intercom.getPersist('selectedCustomer');
//     this.deviceControllerService.getDevicesWithPkgVersionIdUsingGET(selectedCustomer.customerId, element.data.packageVersionId).subscribe((data: any) => {
//       this.deviceData = data.content;
//     });
//   }

//   downloadPackage(file) {
//     this.fileUploadRequestService.downloadPackageUsingGET(file.data.packageVersionId).subscribe(resp => {
//       console.log('resp', resp);
//       const link = this.renderer.createElement('a');
//       link.setAttribute('target', '_blank');
//       link.setAttribute('href', resp['downloadUrl']);
//       window.open(resp['downloadUrl'], "_blank");
//       console.log('File download completed');
//     },
//       error => {
//         this.intercom.showToaster('Data Not Found', 'Currently there is no data in package to download! Please try again later.', TOASTER_TYPES.ERROR);
//       });
//   }

//   afterSelectingPageSize(event) {
//     this.selectedPageSize = event.value;
//     this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.selectedPageSize)
//   }

//   applySearch() {
//     if (this.searchQuery.trim() === '') {
//       this.content = this.dataSource1; // Reset to original data when search query is empty
//     } else {
//       const searchTerm = this.searchQuery.toLowerCase();
//       this.content = this.dataSource1.filter(item =>
//         (item.Name && item.Name.toLowerCase().includes(searchTerm)) ||
//         (item.Description && item.Description.toLowerCase().includes(searchTerm)) ||
//         (item['Target Device'] && item['Target Device'].toLowerCase().includes(searchTerm))
//       );
//     }

//     console.log('Updated content:', this.content);
//     this.PAGES = this.dataSource.length;
//     this.CURR_PAGE = 1; // Reset to first page when search query changes
//     this.dataSource = PaginationComponent.processPages(this.content, this.CURR_PAGE, this.PER_PAGE);
//   }

// }

