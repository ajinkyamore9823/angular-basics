import { Component, OnInit, Input, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { PaginationComponent } from '../pagination/pagination.component';
import { UserResourceService, VehicleRegistrationControlllerService, VehicleResourceService, CompanyMappingResourceService } from 'api-lib-poc';
// import { IntercomService } from 'common-lib';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { TOASTER_TYPES } from '../../public-api';
import { FilterRequestVehicleMonitoringDTO } from 'api-lib-poc/model/filterRequestVehicleMonitoringDTO';
import { NgxSpinnerService } from 'ngx-spinner';
import { BehaviorSubject, debounceTime, skip } from 'rxjs';


@Component({
  selector: 'card-list-sidebar-poc',
  templateUrl: './card-list-sidebar.component.html',
  styleUrls: ['./card-list-sidebar.component.scss']
})
export class CardListSidebarPocComponent implements OnInit, OnChanges {
  @Input() showDropdowns: boolean = false;
  @Input() isVehicleMonitoring: boolean = false;
  @Input() placeholderText: string = 'Search';
  @Output() fetchVehicleListData = new EventEmitter<any>();
  @Output() selectedSearchCriteria = new EventEmitter<any>();
  vehicleList: any[] = [];
  selectedVehicleType: string = "Accelera Model";
  vehicleTypes = [];

  selectedCustomer: string = "Customer Account";
  customerAccount = [];

  marketingModels = [];
  selectedMarketingModel = 'Marketing Model';

  userType = '';
  userId: any;

  typeMapping = {
    oems: "OEM",
    dealers: "Dealer",
    fleets: "Fleet"
};

  selectedOption1: string;
  selectedOption2: string;
  sortKey = null;
  sortIndex = 0;
  sortOrder = true;
  showFilter: boolean = false;
  showvehicles: boolean = false;
  showtrips: boolean = false;
  // @Input() listOptions;
  @Input() listOptions = {
    sortKeys: [],
    sortLabels: [],
    list: [],
    onSelectItem: (item) => { },
    paginationEnabled: true,
    showDelete: false,
    onDeleteItem: (item) => { },
    totalPages:0,
    totalElements:0
  };
  paginatedContent = [];
  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 18;
  PAGES = 1;
  searchModel: string;
  content = [];
  selectedModule;
  selectedVehicle = {};
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];
  fetchingData: boolean=false;
   debouncer:BehaviorSubject<any> =  new BehaviorSubject<any>({searchString:undefined,pageNumber:0,});
    debouncerObservable = this.debouncer.asObservable();


    searchCriteriaDropdown = [
      {
        displayName:'SSN'
      },
      {
        displayName:'VIN'
      },
      {
        displayName:'BodyNo.'
      }
    ]

    totalElements = 0;
  filterRequestVehicleMonitoringDTO: FilterRequestVehicleMonitoringDTO = {accleramodel:'',customerAccount:''};
  userData: any;

  constructor(public vehicleResourceService: VehicleResourceService,
    private localStorage: LocalStorageService,
    private userResourceService: UserResourceService,
    private vehicleRegistrationControlllerService: VehicleRegistrationControlllerService,
     private spinnerService: NgxSpinnerService,
    private intercom: IntercomService,
  private companyMappingResourceService: CompanyMappingResourceService) {
       this.debouncerObservable.pipe(debounceTime(700),skip(1)).subscribe(
            (value)=> this.fetchVehicleListData.emit(value)
            )
    }

  ngOnInit(): void {

    this.selectedModule = JSON.parse(this.localStorage.getItem('selectedModule'));
    if (this.selectedModule === 'trip-mgmt11') {
      this.showtrips = true;

    }
    if (this.selectedModule === 'trip-mgmt') {
      this.selectedSearchCriteria.emit('SSN');
      this.showvehicles = true;
    }
    this.userId = this.intercom.getPersist("userData")?.id;
    this.userType = this.intercom.getPersist("userData")?.userType || '';
    this.userData = this.intercom.getPersist("userData");
    this.getCustomersByUserID(this.userId);
    this.getVehicleTypes(this.userData?.customerName, this.userData?.companyLevel);
    this.getMarketingModels();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.listOptions) {
      this.content = changes.listOptions.currentValue.list;
      this.PAGES = changes.listOptions.currentValue.totalPages;
      this.totalElements = changes.listOptions.currentValue.totalElements;
      this.fetchingData =false;
      this.spinnerService.hide('fetchingDataSpinner');

      if (!this.intercom.getPersist('selectedVehicle')) {
        this.selectSidebarItem(this.intercom.getPersist('selectedVehicle'));
      } else {
        this.selectSidebarItem(this.intercom.getPersist('selectedVehicle'))
      }
    }
  }

  afterPageSelected(page) {
    this.fetchingData =true;
    this.spinnerService.show('fetchingDataSpinner');
    this.CURR_PAGE = page;

    if(this.intercom.getPersist('selectedModule')==='trip-mgmt'){
      this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: page-1})
      }
  }


  selectSidebarItem(item) {
    this.selectedVehicle = item;
    if (this.selectedModule === 'trip-mgmt') {
      // this.intercom.setPersist('selectedVehicle', item)
      this.localStorage.setItem('selectedVehicle', JSON.stringify(item));
    }
    if (this.selectedModule === 'trip-mgmt11') {
      // this.intercom.setPersist('selectedVehicle', item)
      this.localStorage.setItem('selectedVehicle', JSON.stringify(item));
    }
    this.listOptions.onSelectItem(item);
  }

  fetchFilteredVehicleMonitoringData() {
    const filterRequestVehicleMonitoringDTO: FilterRequestVehicleMonitoringDTO = {};

    if (this.selectedVehicleType && this.selectedVehicleType !== 'Accelera Model') {
      filterRequestVehicleMonitoringDTO.accleramodel = this.selectedVehicleType;
    }

    if (this.selectedCustomer && this.selectedCustomer !== "Customer Account") {
      filterRequestVehicleMonitoringDTO.customerAccount = this.selectedCustomer;
    }
    if (Object.keys(filterRequestVehicleMonitoringDTO).length > 0) {
      this.fetchingData =true;
      this.spinnerService.show('fetchingDataSpinner');
      this.filterRequestVehicleMonitoringDTO = filterRequestVehicleMonitoringDTO;
      this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,
        searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0})
        this.CURR_PAGE = 1;
    }
  }

  onFilterClicked() {
    this.showFilter = !this.showFilter;
  }

  sortAlphabateically(data, key, sortOrder = true) {
    this.CURR_PAGE = 1;
    try {
      this.sortKey = key;
      if (sortOrder) {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      } else {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }


  afterSearch({ search, value }) {
    this.fetchingData =true;
    this.spinnerService.show('fetchingDataSpinner');
    this.searchModel = search;

      this.fetchingData=true
      this.spinnerService.show('fetchingDataSpinner');
      this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0})
      this.CURR_PAGE = 1


  //   else{

  //   if (this.listOptions.paginationEnabled) {
  //     this.sortOrder = true;

  //     if (this.searchModel === '') {

  //       if ((this.selectedVehicleType && this.selectedVehicleType !== 'Accelera Model') ||
  //           (this.selectedCustomer && this.selectedCustomer !== "Customer Account")) {

  //         this.fetchFilteredVehicleMonitoringData();
  //       } else {

  //         this.content = this.listOptions.list;
  //         this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
  //       }


  //       this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
  //     } else {

  //       if (value.length > 0) {
  //         this.content = value;
  //         if (this.listOptions.sortKeys.length > 0) {
  //           this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
  //         } else {
  //           this.sortAlphabateically(this.content, Object.keys(value[0])[this.sortIndex]);
  //         }
  //       } else {
  //         this.content = [];
  //       }

  //       this.paginatedContent = PaginationComponent.processPages(value, this.PAGES, this.PER_PAGE);
  //     }
  //   } else {

  //     if (this.searchModel === '') {

  //       if ((this.selectedVehicleType && this.selectedVehicleType !== 'Accelera Model') ||
  //           (this.selectedCustomer && this.selectedCustomer !== "Customer Account")) {

  //         this.fetchFilteredVehicleMonitoringData();
  //       } else {

  //         this.content = this.listOptions.list;
  //       }
  //     } else {
  //       this.content = value;
  //     }

  //     this.sortOrder = true;
  //     if (this.listOptions.sortKeys.length > 0) {
  //       this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
  //     } else {
  //       this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
  //     }
  //   }
  // }
  }



  getConnectionColor(item) {
    if (this.selectedModule === 'trip-mgmt') {
      if (this.selectedVehicle && this.selectedVehicle['vehicleId'] && item?.vehicleId === this.selectedVehicle['vehicleId']) {
        return 'selected-card'
      } else {
        return '';
      }
    }else if (this.selectedModule === 'trip-mgmt11') {
      if (item?.tripId === this.selectedVehicle['tripId']) {
        return 'selected-card'
      } else {
        return '';
      }
    }
  }

  getBorderColor(item) {
    if (Object.keys(item).length > 0) {
      if (item.vehicleConnectedState?.toLowerCase() === 'connected') {
        return 'solid 5px #3CBD7A';
      }
      if (item.vehicleConnectedState?.toLowerCase() === 'created') {
        return 'solid 5px #188FA7';
      }
      if (item.vehicleConnectedState?.toLowerCase() === 'disconnected') {
        return 'solid 5px #A4A4A4';
      }
    }
    else {
      return 'none';
    }
  }

  getVehicleTypes(companyName, companyType) {
    this.companyMappingResourceService.getAllAcceleraModelNameUsingPOST([{
      'companyName': companyName,
      'companyType': companyType
  }]).subscribe(data=>{
      console.log(data);
    this.vehicleTypes = [...data];
    this.vehicleTypes.forEach((item) => {
      item["selected"] = false;
    })
      this.vehicleTypes = [...this.vehicleTypes];
    }, error=>{
      this.vehicleTypes = [];
    });

    // this.vehicleResourceService.getAllVehicleTypesUsingGET1()?.subscribe({
    //   next: (resp) => {
    //     this.vehicleTypes = resp.content;
    //     this.vehicleTypes.forEach((item) => {
    //       item["selected"] = false;
    //     })
    //   },
    //   error: (err) => {
    //     this.vehicleTypes = [];
    //   },
    // });
  }

    // External User dropdown
    getMarketingModels(){
      // this.vehicleResourceService.getAllMArketingDataUsingGET()?.subscribe({
      //   next: (resp) => {
      //     this.marketingModels = resp;
      //     this.marketingModels.forEach((item) => {
      //       item["selected"] = false;
      //     })
      //   },
      //   error: (err) => {
      //     this.marketingModels = [];
      //   },
      // });
    }
    afterSelectingVehicleType(event) {
      if(!event){
        this.filterRequestVehicleMonitoringDTO.accleramodel = '';
      }
      this.selectedVehicleType = event;
      if (this.selectedVehicleType && this.selectedVehicleType !== 'Accelera Model') {
        this.fetchFilteredVehicleMonitoringData();
      } else {
        if (this.selectedCustomer && this.selectedCustomer !== "Customer Account") {
          this.fetchFilteredVehicleMonitoringData();
        } else {
          this.fetchingData =true;
          this.spinnerService.show('fetchingDataSpinner');
          this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0})
        }
      }
    }

    afterSelectingCustomer(event) {
      if(!event){
        this.filterRequestVehicleMonitoringDTO.customerAccount = '';
        this.filterRequestVehicleMonitoringDTO.accleramodel = '';
        this.selectedVehicleType = 'Accelera Model'
      }
      this.selectedCustomer = event;
      const selectedCustomerObj = this.customerAccount.find(customer => customer.name === event);
      this.selectedCustomer = selectedCustomerObj ? selectedCustomerObj.id : "Customer Account";
      if(selectedCustomerObj != undefined){
        this.getVehicleTypes( selectedCustomerObj.name,  selectedCustomerObj.type)
      }else{
        this.getVehicleTypes(this.userData?.customerName, this.userData?.companyLevel);
      }      
      if (this.selectedCustomer && this.selectedCustomer !== "Customer Account") {
        this.fetchFilteredVehicleMonitoringData();
      } else {
        if (this.selectedVehicleType && this.selectedVehicleType !== 'Accelera Model') {
          this.fetchFilteredVehicleMonitoringData();
        } else {
          this.fetchingData =true;
          this.spinnerService.show('fetchingDataSpinner');
          this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0})
        }
      }
    }


    getCustomersByUserID(userId) {
      this.companyMappingResourceService.getAllCustomerForLoggedInUser2UsingGET(this.userData?.customerName, this.userData?.companyLevel).subscribe(data=>{
        console.log(data);
        for (const [key, type] of Object.entries(this.typeMapping)) {
          if (Array.isArray(data[key])) {
              const typedArray = data[key].map(item => ({ ...item, type }));
              this.customerAccount = this.customerAccount.concat(typedArray);
          }
      }
        this.customerAccount.forEach((item) => {
          item["selected"] = false;
        })
        this.customerAccount = [...this.customerAccount];
      }, error=>{
        this.customerAccount = [];
      })

      // this.userResourceService
      //   .getSpecificDetailsForCustomerUsingGET(userId)
      //   ?.subscribe({
      //     next: (resp: any) => {
      //       this.customerAccount = resp.content;
      //       this.customerAccount.forEach((item) => {
      //         item["selected"] = false;
      //       })

      //       this.customerAccount = [...this.customerAccount];
      //     },
      //     error: (err) => {
      //       this.customerAccount = [];
      //     },
      //   });
    }

    afterSelectingMarketingModel(event){

    }


    afterSelectingSearchCriteria(event){
      if( this.searchModel != undefined && this.searchModel ){
        this.fetchingData = true;
        this.spinnerService.show('fetchingDataSpinner');
        this.debouncer.next({...this.filterRequestVehicleMonitoringDTO,searchString:(this.searchModel == '')?undefined:this.searchModel,pageNumber: 0})

      }
       if(event?.displayName?.toLowerCase() == 'bodyno.'){
        this.selectedSearchCriteria.emit('bodyno');
        return;
      }
      this.selectedSearchCriteria.emit(event.displayName);
    }
}
