import { Component, OnInit, Renderer2,Inject,InjectionToken, ViewChild, OnChanges, OnDestroy  } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { PackageVersionResourceService, DeviceControllerService, MessageDataReqDTO, FileUploadRequestResourceService, BinaryFileDetailsResourceService } from 'api-lib';
import { COMPONENT_STATE, ErrorHandlingService, IntercomService, MenuService, PaginationComponent, UserAuthority } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';
import { Subscription } from "rxjs";

// export const INTERCOM_SERVICE = new InjectionToken<IntercomService>('IntercomService');


@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss'],

})
export class PackagesScreenComponent implements OnInit, OnDestroy {

  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  constructor(
    private router: Router,
    private intercom: IntercomService,
    public packageService: PackageVersionResourceService, private renderer: Renderer2,
    public deviceControllerService: DeviceControllerService, public fileUploadRequestService: FileUploadRequestResourceService,
    private binaryFileDetailsResourceService: BinaryFileDetailsResourceService,
    public menuService: MenuService

  ) { }
  @ViewChild('dgnPagination') elPagination: any
  /*
    // jscpd:ignore-start
  */
  displayedColumns: string[] = ['File Name', 'File Size', 'File Type','Created By', ' '];
  moment: any = moment_;
  dataSource = [];
  dataSource1 = [];
  selectedDevice;
  content;
  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;
  selectedRow = null;
  show:number = 0;
  isCompValid : boolean = true;
  showC = false;
  isDesc: boolean = false;
  breadHeight = 0;
  deviceData: any = [];
  packageName = '';
  searchQuery: string = '';
  /*
    // jscpd:ignore-end
  */
  totalPackage =0;
  selectedPageSize: number = 10;
  pageSizeOptions =[
    {
      value :"5"
    },
    {
      value : "10"
    },
    {
      value :"15"
    },
    {
      value :"20"
    },
    {
      value :"25"
    }
  ];
  createNewFile = false;
  authorities: any;
  createFilePermission:string = UserAuthority.FILE_MANAGEMENT.UPLOAD_BINARY_FILE;


  onNewFileClicked() {
    this.router.navigateByUrl('/screens/binary-upload/new');
  }

  showCalender(element) {
    if (this.selectedRow === element) {
      this.show = element.Id;
    } else {
      this.show = 0;
    }
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  /*
     // jscpd:ignore-start
   */
  ngOnInit(): void {
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId
      this.getPackageData();
    });
    this.intercom.setSelectedModule('binary-mgmt');
    this.breadHeight = this.intercom.getPersist('breadHeight');
    
  }

  afterPageSelected(page) {
    console.log(page);
    this.CURR_PAGE = page;
  }

  onAddToCampaignClicked() {
    this.intercom
      .showToaster(
        ' ',
        `Thank you for adding the package for campaign creation.
         This feature is not available right now,
         This will be available super soon! Thanks you !`,
        TOASTER_TYPES.ERROR);
  }

  onExternalLinkClicked(element) {
    console.log(element);
    this.intercom.setPersist('selectedPackage', element);
    this.router.navigateByUrl(`/screens/software-management/details/${element.Id}`);
  }

  mouseEnter(row) {
    this.selectedRow = row;
  }

  mouseLeave(row) {
    this.selectedRow = null;
  }
  /*
     // jscpd:ignore-end
   */

  /*
     // jscpd:ignore-start
   */
  getPackageData() {
    this.searchQuery = '';
    const params = { filter_criteria: '{"content_type":"SOFTWARE"}' };
    this.binaryFileDetailsResourceService.getAllBinaryFileDetailsByCustomerIdUsingGET(this.selectedCustomerId).subscribe((data: any) => {
      this.content = data.map(x => {
        return {
          'File Name': x.binaryFileName,
          'File Size': x.fileSize,
          'File Type':x.fileType,
          'Created By': x.createdBy,
          // 'Created At': x.createdOn,
          // 'Effective Date': x.activationTime,
          // 'Upload Information': x.uploadInformation || x.version,
          // Id: x.packageVersionId,
          data: x
        };
      });
      // this.content.sort((a, b) => b.createdOn.localeCompare(a.createdOn));
      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.dataSource.length;
      this.totalPackage = this.content.length;
    });
  }
  /*
    // jscpd:ignore-end
  */

  // sort(property) {
  //   this.isDesc = !this.isDesc; //change the direction    
  //   let direction = this.isDesc ? 1 : -1;
  //   this.dataSource1.sort(function (a, b) {
  //     if (a[property] < b[property]) {
  //       return -1 * direction;
  //     }
  //     else if (a[property] > b[property]) {
  //       return 1 * direction;
  //     }
  //     else {
  //       return 0;
  //     }
  //   });
  //   this.dataSource1 = [...this.dataSource1];
  //   this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)
  // }

  sort(property) {
    this.isDesc = !this.isDesc; //change the direction      
    // this.column = property;      
    let direction = this.isDesc ? 1 : -1;
    if (property == 'DATE') {
      this.dataSource1.sort((a, b) => {
        let aDate = new Date(a['DATE']).toISOString();
        let bDate = new Date(b['DATE']).toISOString();
        if (direction === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      this.dataSource1.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * direction;
        }
        else if (a[property] > b[property]) {
          return 1 * direction;
        }
        else {
          return 0;
        }
      });
    }
    // console.log("sort",this.dataSource)      
    this.dataSource1 = [...this.dataSource1]
    this.dataSource = PaginationComponent.processPages(this.dataSource1, this.PAGES, this.PER_PAGE)
  }

  closeCalc(event: any) {
    this.show = 0;
  }

  /*
    // jscpd:ignore-start
  */
  getDevicesWithPkgVersionId(element) {
    this.packageName = element.Name;
    const selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.deviceControllerService.getDevicesWithPkgVersionIdUsingGET(selectedCustomer.customerId, element.data.packageVersionId).subscribe((data: any) => {
      this.deviceData = data.content;
    });
  }

   downloadPackage(file) {   
    this.binaryFileDetailsResourceService.downloadBinaryFileUsingGET(file.data.id).subscribe(resp => {
      const link = this.renderer.createElement('a');
      link.setAttribute('target', '_blank');
      link.setAttribute('href', resp['downloadUrl']);
      window.open(resp['downloadUrl'], "_blank");
    }, error => {
      this.intercom.showToaster('Data Not Found', 'Currently there is no data in package to download! Please try again later.', TOASTER_TYPES.ERROR);
    });
  }


 

  applySearch() {
    if (this.searchQuery.trim() === '') {
      this.content = this.dataSource1; // Reset to original data when search query is empty
    } else {
      const searchTerm = this.searchQuery.toLowerCase();
      this.content = this.dataSource1.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchTerm)
        )
      )
    }
    this.resetPagination();
  }
 /*
    // jscpd:ignore-end
  */
  
  afterSelectingPageSize(event){
    this.selectedPageSize = event.value;
    this.resetPagination();
  }
 
  resetPagination() {
    this.dataSource = PaginationComponent.processPages(this.content,this.PAGES,this.selectedPageSize)
    this.CURR_PAGE = 1;
    this.PAGES = this.dataSource.length;
    if(this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
  }
  
  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.createNewFile = this.authorities.includes('file-mgmt:upload-binary-file');
  }
}
