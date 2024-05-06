import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService, COMPONENT_STATE, TOASTER_TYPES, UserAuthority,} from 'common-lib';
import { Utility } from '../../utility';
import { DriverDetailsOptions } from '../../enums/driver-details.enum';
import { DriverDetailsDTO, DriverScoreControllerService } from 'api-lib';
import { Subscription } from 'rxjs';


@Component({
  selector: 'lib-driver-details-screen',
  templateUrl: './driver-details-screen.component.html',
  styleUrls: ['./driver-details-screen.component.scss']
})
export class DriverDetailsScreenComponent implements OnInit, OnDestroy {

  searchModel = '';
  selectedUser: any;
  selectedDriver:any;
  activeSlide = 'DRIVER_MANAGEMENT.DRIVER_DETAILS.DRIVER_HISTORY';
  timeSlot = 'WEEK';
  activeOption : DriverDetailsOptions = DriverDetailsOptions.SCORE;
  editPageOpen: boolean = false;
  finalDriverScore;
  vehicleCount;
  AlertCount;
  totalDistance;
  faultCount;

  tripCount;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  driverList: any;

  constructor(
    private intercom: IntercomService,
    private driverService: DriverScoreControllerService,
    private http : HttpClient,
  ) { }

  selectedCustomer;
  // @ViewChild('userSet') userSet : any;
  listOptions = {
    sortKeys: ['firstName', 'userRoles'],
    sortLabels: ['DRIVER_MANAGEMENT.DRIVER_HISTORY.NAME', 'DRIVER_MANAGEMENT.DRIVER_HISTORY.ROLE'],
    list: [],
    onSelectItem: this.onSelectedItem.bind(this),
    paginationEnabled: true
  };

  mainContentOptions = {
    createBtn: 'Edit Driver',
    cancleBtn: 'New Driver',
    tabs: ['DRIVER_MANAGEMENT.DRIVER_DETAILS.DRIVER_HISTORY','DRIVER_MANAGEMENT.DRIVER_DETAILS.DRIVER_DETAILS'],
    onCreateClicked: this.onNewUserClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    permissions:[UserAuthority.USER.CREATE_USER,UserAuthority.USER.UPDATE_USER],
  };

  onNewUserClicked() {
    // this.router.navigateByUrl('/screens/user-mgmt/new-user');
  }

  afterTabSelected(label) {
      this.activeSlide = label;
  }

  onEditClicked() {
    if (this.selectedDriver) {
      // this.router.navigateByUrl(`/screens/user-mgmt/edit-user`);
    }
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule('driver-mgmt');
    this.intercom.getPersist('selectedTripDetails');
    this.intercom.setSelectedModule('driver-mgmt');
    this.activeSlide = this.mainContentOptions.tabs[0];
    this.selectedDriver = this.intercom.getPersist('selectedDriver');
    // this.selectedCustomer = this.intercom.getPersist('selectedCustomer');    
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if(data && data?.customerId){
      this.selectedCustomerId = data.customerId;
      // if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
        this.getDriverList();
      }
      // }
    });
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
      if (this.selectedCustomer && Object.keys(this.selectedCustomer).length > 0) {
        this.updateUserContent(this.selectedCustomer);
      }
    });

  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  onSelectedItem(customer) {
    if(!this.intercom.getPersist('selectedTripDetails')){
      this.selectSidebarItem(customer);
    }else {
      this.intercom.setPersist('selectedTripDetails', null)
    }

    this.fetchDriverStats();
  }

  
  fetchDriverScoreData() {
    this.driverService.getDriverScoreUsingGET(this.selectedDriver.driverId)
      .subscribe({
        next: (data) => {
          const score = (data.finalScore / 10).toFixed(1);
          this.setFinalDriverScore(score);
        },
        error: error => {
          let title = 'Driver score fetch Failed';
          let desc = `Driver score fetch failed due to "${error?.error?.detail}"`;
          if (error.status === 403) {
            title = "Access Denied"
            desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        }
      })
  }

  selectSidebarItem(user) {
    if (Array.isArray(user)) {
      return
    }
    if (user?.driverId) {
      // this.userService.getUserDetailsByIdUsingGET(user.userId).subscribe((userDetails: any) => {
        this.selectedDriver = user;
        this.intercom.setPersist('selectedDriver', user);
        // this.router.navigateByUrl(`/screens/driver-mgmt/driver-details`);
      // });
    } else {
      this.intercom.setPersist('selectedDriver', user);
    }
  }

  getDriverList() {
    // if (!customer || !customer.customerId) {
      // return;
    // }
    this.driverService.getDriverDetailsUsingGET(this.selectedCustomerId)
    .subscribe({
      next:(driverList:DriverDetailsDTO[]) => {
        this.driverList = driverList;
        if(!driverList || driverList.length === 0){
          this.selectSidebarItem({});
        }
        driverList.sort((a,b)=>{
          if(a.driverId < b.driverId)
            return -1;
          return 1;
        })
        let driverDisplayList : any[] = [];
        driverList.forEach(driver => {
          let firstName = driver.driverName.split(' ')[0] ? driver.driverName.split(' ')[0] : '';
          let lastName = driver.driverName.split(' ')[1] ? driver.driverName.split(' ')[1] : ''; 
          driverDisplayList.push({
            ...driver,
            firstName: firstName + " " + lastName,
            lastName : lastName,
            displayText: `${driver.driverName}`,
            userRoles: driver.role,
            imageUrl: Utility.getProfileLetters(firstName, lastName),
            driverId: driver.driverId,
            emailId : driver.emailId
          })
        })
        if(this.intercom.getPersist('selectedTripDetails')){
          let driverId = this.intercom.getPersist('selectedTripDetails')
           let tripsDriver = driverDisplayList.filter(items => {
            return items.driverId === driverId.DriverId;
            // items.driverId === driverId
           })
           this.selectedDriver = tripsDriver[0]
          //  this.intercom.setPersist('selectedTripDetails', null)
          this.selectSidebarItem(this.selectedDriver);
         }

        this.listOptions = { 
          ...this.listOptions, list: driverDisplayList };
        if (!this.selectedDriver) {
          this.selectedDriver = driverDisplayList[0];
          this.intercom.setPersist('selectedDriver', driverDisplayList[0]);
        }
        this.selectSidebarItem(this.selectedDriver);
        
      },
      error : err => {
        let title = 'Drivers list fetch Failed';
        let desc = `Drivers list fetch failed due to "${err?.error?.message}"`;
        if (err.status === 403) {
          title = "Access Denied"
          desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
        }
        this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
      }
    })
  }

  updateUserContent(customer) {
    // this.userService.getCustomersByIdUsingGET(customer.customerId).subscribe(d => {
    //   this.updateList(d);
    // });
  }

  getProfileLetters(firstName = ' ', lastName = ' ') {
    return (firstName[0] + lastName[0]).trim().toUpperCase();
  }

  setSelectedOption(option: DriverDetailsOptions) {
      this.activeOption = option;
  }

  setFinalDriverScore(finalScore:string){
    this.finalDriverScore = this.driverList.length > 0 ? finalScore : 0 ;
  }


  fetchDriverStats(){
    this.driverService.getDriverStatsByDriverIdUsingGET(this.selectedDriver.driverId).subscribe(res => {
      const score = (res.driverScore / 10).toFixed(1);
      this.setFinalDriverScore(score);
      this.tripCount = this.driverList.length > 0 ? res.tripCount : 0 ;
      this.vehicleCount = this.driverList.length > 0 ? res.vehiclesCount : 0;
      this.AlertCount =  this.driverList.length > 0 ? res.alertCount : 0;
      this.totalDistance = this.driverList.length > 0 ? res.totalDist.toFixed(2) : 0;
      this.faultCount =  this.driverList.length > 0 ? res.faultCount : 0;
    })  
  }

}
