// import { Component, OnInit, Renderer2 } from '@angular/core';
// import { MatTableDataSource } from '@angular/material/table';
// import { Router } from '@angular/router';
// import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, PackageDataResourceService } from 'api-lib';
// import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
// import * as moment_ from 'moment';
// import { TOASTER_TYPES } from 'common-lib';


// @Component({
//   selector: 'lib-packages-screen',
//   templateUrl: './packages-screen.component.html',
//   styleUrls: ['./packages-screen.component.scss']
// })
// export class PackagesScreenComponent implements OnInit {

//   constructor(
//     private router: Router,
//     public errorHandlingService: ErrorHandlingService,
//     private intercom: IntercomService, private packageDataResourceService: PackageDataResourceService,
//     public packageService: PackageVersionResourceService, private renderer: Renderer2,
//     public deviceControllerService: DeviceControllerService, public fileUploadRequestService: FileUploadRequestResourceService
//   ) { }
//   displayedColumns: string[] = ['Name', 'Target Device', 'Status', 'Created By', 'Approved By'];
//   moment: any = moment_;
//   dataSource = [];
//   dataSource1 = [];
//   selectedDevice;
//   content;
//   CURR_PAGE = 1;
//   PAGES = 1;
//   PER_PAGE = 10;
//   selectedRow = null;
//   show:number = 0;
//   isCompValid : boolean = true;
//   showC = false;
//   isDesc: boolean = false;
//   breadHeight = 0;
//   deviceData: any = [];
//   packageName = '';
//   searchQuery: string = '';
//   totalPackage =0;
//   selectedPageSize: number = 10;
//   pageSizeOptions =[
//     {
//       value :"5"
//     },
//     {
//       value : "10"
//     },
//     {
//       value :"15"
//     },
//     {
//       value :"20"
//     },
//     {
//       value :"25"
//     }
//   ];


//   onPackageClicked() {
//     this.router.navigateByUrl('/screens/software-management/new');
//   }

//   showCalender(element) {
//     if (this.selectedRow === element) {
//       this.show = element.Id;
//     } else {
//       this.show = 0;
//     }
//   }

//   ngOnInit(): void {
//     this.intercom.setSelectedModule('software-mgmt');
//     this.getPackageData();
//     this.breadHeight = this.intercom.getPersist('breadHeight');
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
//     this.router.navigateByUrl(`/screens/software-management/details/${element.Id}`);
//   }

//   mouseEnter(row) {
//     this.selectedRow = row;
//   }

//   mouseLeave(row) {
//     this.selectedRow = null;
//   }

//   getPackageData() {
//     const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
//     this.packageDataResourceService.getPackageDataByLoggedInUserUsingPOST().subscribe((data: any) => {
//       this.content = data.map(x => {
//         return {
//           Name: x.title,
//           'Target Device': x.targetType,   
//           Status: x.packageApprovalStatus, 
//           'Created By': x.createdBy, 
//           'Approved By': x.actionTakenBy, 
//           Id: x.id,
//           data: x
//         };
//       });
//       // this.content.sort((a, b) => b.data.updatedOn.localeCompare(a.data.updatedOn));
//       this.dataSource1 = this.content; // Stored for sorting
//       this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
//       this.PAGES = this.dataSource.length;
//       this.totalPackage = this.content.length;
//     });
//   }

//   sort(property) {
//     this.isDesc = !this.isDesc; //change the direction      
//     // this.column = property;      
//     let direction = this.isDesc ? 1 : -1;
//     if (property == 'DATE') {
//       this.dataSource1.sort((a, b) => {
//         let aDate = new Date(a['DATE']).toISOString();
//         let bDate = new Date(b['DATE']).toISOString();
//         if (direction === -1) {
//           return bDate.localeCompare(aDate);
//         } else {
//           return aDate.localeCompare(bDate);
//         }
//       });
//     } else {
//       this.dataSource1.sort(function (a, b) {
//         if (a[property] < b[property]) {
//           return -1 * direction;
//         }
//         else if (a[property] > b[property]) {
//           return 1 * direction;
//         }
//         else {
//           return 0;
//         }
//       });
//     }
//     this.dataSource1 = [...this.dataSource1]
//     this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)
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
//       const link = this.renderer.createElement('a');
//       link.setAttribute('target', '_blank');
//       link.setAttribute('href', resp['downloadUrl']);
//       window.open(resp['downloadUrl'], "_blank");
//       console.log('File download completed');
//     }, error => {
//       this.intercom.showToaster('Data Not Found', 'Currently there is no data in package to download! Please try again later.', TOASTER_TYPES.ERROR);
//     });
//   }

//   getStatusColor(status: string): string {
//     const statusColorMap = {
//       'pending': '#FFBF00',
//       'approved': '#00B918',
//       'rejected': '#DF1E16'
//     };
//     const defaultColor = 'gray'; // Default color if status doesn't match any mapping
//     return statusColorMap[status.toLowerCase()] || defaultColor;
//   }

//   getCircleStyles(status: string): string {
//     const circleColor = this.getStatusColor(status);
//     if (circleColor) {
//       return `width: 12px; height: 12px; border-radius: 50%; background-color: ${circleColor}; margin-right: 10px;`;
//     } else {
//       return ''; // Return empty string if no valid circle color
//     }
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
  
//   console.log('Updated content:', this.content);
//   this.PAGES = this.dataSource.length;
//   this.CURR_PAGE = 1; // Reset to first page when search query changes
//   this.dataSource = PaginationComponent.processPages(this.content, this.CURR_PAGE, this.PER_PAGE);
// }
// afterSelectingPageSize(event){
//   this.selectedPageSize = event.value;
//   this.dataSource = PaginationComponent.processPages(this.content,this.PAGES,this.selectedPageSize)
// }
  
// }