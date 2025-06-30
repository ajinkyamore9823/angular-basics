import { AfterViewInit, Component, OnChanges, OnInit, SimpleChange, SimpleChanges, Inject, ViewChild, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { VehicleTypeResourceService, ConfigDataResourceService, VehicleResourceService } from 'api-lib-poc';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { PaginationComponent, TOASTER_TYPES, PopupComponent, UserAuthority, PopupPocComponent } from 'common-lib';
import { IntercomService } from 'common-lib';
import { CreateConfigurationCampaignComponent } from './create-configuration-campaign/create-configuration-campaign.component';
import { UserAuthorityPaccarPoc } from 'common-lib';
import { DeviceControllerService } from 'api-lib';

@Component({
  selector: 'lib-new-campaign-screen',
  templateUrl: './new-campaign-screen.component.html',
  styleUrls: ["./new-campaign-screen.component.scss"]
})
export class NewCampaignScreenComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('dgnAssetType') elAssetType: any;

  isDisabled: boolean = false;
  createDBtn = 'Next'
  contentOptions = {
    createBtn: this.createDBtn,
    cancleBtn: 'Cancel',
    tab: ['New Campaign'],
    onCreateClicked: this.createCampaign.bind(this),
    onCancleClicked: this.goBack.bind(this),
    isDisabled: this.isDisabled,
    createPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN,
    cancelPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN
  };
  selectedDevicesCount: number;
  selectedPackage: {};
  @ViewChild("dgnRowPerPage") elPagination: any;
  @ViewChild("campPage") campPagination: any; 

  @ViewChild(CreateConfigurationCampaignComponent)
  public childComponent: CreateConfigurationCampaignComponent;

  showView = 'grid';
  activeTab: any;
  tabs = ['Configuration Repository', 'Asset', 'Campaign'];
  packageDetails = [];
  searchModel: string;
  isLoading: boolean = true;
  packageDataSource =[]
  selectedDevice = 'Devices';

  rows = [];
  theme: any;
  selectedDevicesView: any;
  createCampaignData = {
    contentType: 'CONFIG',
    packageName: '',
    devices: [],
    packageData: {
      vehicleTypeId: null,
      vehicleType:null
    },
    deviceGroupId: null,
    targetType: '',
    targetTypeId: null
  }

  pageSizeOptions = [];
 
  packageDataCount: number = null;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  packageSelectedCheck: boolean = false;

  @ViewChild('menu') menu;
  @Input() public showMenu = false;
  @ViewChild('child') child: any;
  @ViewChild('forCampBtnValue') forCampBtnValue: any;
  cols = [];
  configurationType: string;

  //vehicle section
  vehiclesList = [];
  filteredVehicles = [];
  vehicles: any[] = [];
  selectedVehicleView: any;
  selectedPageSize: number;
  vehicleSortOptions = [
    {
      key: 'Sort by Ascending',
      value: 'chassisNo'
    },
    {
      key: 'Sort by Descending',
      value: 'chassisNo'
    }
  ];
  selectedVehicleType: any;
  selectedVehicles: any = [];
  searchVehicles = [];
  @Input() public showVehicleMenu = false;
  @ViewChild('vehicleMenu') vehicleMenu;
  selectVehicleOptions = [
    {
      key: 'Select all shown on page'
    },
    {
      key: 'Select all vehicles'
    },
    {
      key: 'Clear page selection'
    },
    {
      key: 'Clear all selection'
    }
  ];
  searchSelectedVehicleModel: string; 
  isAllSelected: boolean=true
  sortCondition : any =  [];
  searchCondition : any = {};

  customColumns: any = [ 
          { field: "noFilter" ,visible: true, width: '0px'},
          { field: "select",visible: true, width: '80px'},
          { field: "id", header: "Configuration ID", customTemplate:"config-data", sortable: true, searchable: true ,visible: true},
          { field: "configName", header: "Name", sortable: true, searchable: true ,visible: true,},
          { field: "configType", header: "Configuration Type", sortable: true, searchable: true ,visible: true},
          { field: "configDataStatus", header: "Configuration Status", sortable: true, searchable: true ,visible: true,},
          { field: "vehicleType", header: "Vehicle Type", sortable: true, searchable: true ,visible: true,},
          { field: "actionTakenBy", header: "Approved By", sortable: true,searchable: true ,visible: true,},
          { field: "createdBy", header: "Author", sortable: true, searchable: true ,visible: true,},
        ];
  searchRetain: boolean=false

  constructor(public intercom: IntercomService,
    public router: Router, public dialog: MatDialog,
    public vehicleTypeResourceService: VehicleTypeResourceService,
    public configDataResourceService: ConfigDataResourceService,
    public vehicleResourceService: VehicleResourceService,
    private deviceController: DeviceControllerService) {
    this.cols = ['chassisNo'];
  }
  ngAfterViewInit(): void {
    if (localStorage.getItem('selectedConfigPackageId') !== undefined &&
      localStorage.getItem('selectedConfigPackageId') !== null) {
      this.createCampaignData['packageData'] = JSON.parse(localStorage.getItem('selectedConfigPackageId'))['data'];
      this.packageDataCount = 1;
    }
  }

resetPaginationPackage() {
  this.packageDataSource = [];
  
  this.CURR_PAGE = 1;
  this.PAGES = this.packageDataSource.length;
  if(this.elPagination) {
    this.elPagination.resetPage();
  }
}  

  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;
    this.CURR_PAGE = 1;
    this.campPagination?.resetPage();
    this.getAllPackages()
  }


  ngOnInit(): void {
    this.intercom.setSelectedModule('new-campaign');
    this.intercom.setPersist('filtersModel',[])
    this.getAllPackages();
    this.getAllVehicles();

    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });

    document.addEventListener('click', (e) => {
      if (this.vehicleMenu && !this.vehicleMenu.nativeElement.contains(e.target)) {
        this.showVehicleMenu = false;
      }
    });
  }


  changeView(view: string) {
    this.showView = view;
  }

  ngOnChanges(changes: SimpleChanges) {

  }

  createCampaign() {
    if (this.activeTab === 'Configuration Repository') {
      if (this.packageDataCount === null || this.packageDataCount === 0) {
        this.intercom.showToaster('Package Error', `Please select a package to continue`, TOASTER_TYPES.ERROR);
        return;
      }
      this.contentOptions.createBtn = 'Next';
      this.activeTab = 'Asset';
      this.selectedTab('Asset');
      this.child?.selectTab(1);
      this.forCampBtnValue?.changeSftCampBtn();
    } else if (this.activeTab === 'Asset') {
      this.contentOptions.createBtn = 'Next';
      this.child?.selectTab(2);
      this.activeTab = 'Campaign';
      this.selectedTab('Campaign');
    } else {
      this.contentOptions.createBtn = 'Create Campaign';
      this.childComponent?.onCreateCampaignClicked();
    }
  }


  goBack() {
    this.router.navigateByUrl('/screens/data-logging/list');
  }

  selectVehicleType() {

    this.vehicleTypeResourceService.getVehicleTypeByIdUsingGETPOC(this.createCampaignData.packageData.vehicleType).subscribe((res: any) => {
      console.log('----> ', res);

      this.filteredVehicles = [];
      const selectedVehicle = res
      if (selectedVehicle) {
        this.selectedVehicleType = selectedVehicle;
        setTimeout(() => {
          this.elAssetType?.setValue(this.selectedVehicleType.vehicleType);
          if (this.filteredVehicles.length === 0) {
            this.getVehiclesByVehicleType(this.selectedVehicleType);
          }
        }, 500);
      }

    });


  }

  selectedTab(tab) {
    this.activeTab = tab;

  if (tab === 'Configuration Repository') {
    this.showView = 'grid';
    this.searchRetain=true
    this.getAllPackages()
  }
    if (tab === 'Asset') {
      if (this.packageDataCount === null || this.packageDataCount === 0) {
        this.child?.selectTab(0);
        this.intercom?.showToaster('Package Error', `Please select a package to continue`, TOASTER_TYPES.ERROR);
        return;
      }
      this.selectVehicleType()
      this.contentOptions.createBtn = 'Next';
      this.CURR_PAGE = 1;
    } else if (tab === 'Campaign') {
      this.contentOptions.createBtn = 'Create Campaign';
      if (this.packageDataCount === null || this.packageDataCount === 0) {
        this.child?.selectTab(0);
        this.intercom.showToaster('Package Error', `Please select a package to continue`, TOASTER_TYPES.ERROR);
        return;
      }
      if (this.selectedVehicles.length === 0) {
        this.child?.selectTab(1);
        this.intercom?.showToaster('Asset Error', `Please select an asset to continue`, TOASTER_TYPES.ERROR);
        return;
      }
    } else {
      this.contentOptions.createBtn = 'Next';
      this.CURR_PAGE = 1;
      this.PAGES = this.packageDataSource.length;
    }
  }

  getAllPackages() {
    this.isLoading = true;
    this.packageDataSource=[]
    let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    console.log('payload',payload)
    this.configDataResourceService.getActiveConfigDataByFilterCriteriaUsingPOST2(payload,"APPROVED").subscribe((x: any) => {
      // x.content.sort((a: any, b: any) => b.actionTakenAt.localeCompare(a.actionTakenAt));
      this.packageDetails = x.content;
      this.packageDetails = x.content.map((x: any) => ({
        'id': x.configDataId,
        'configName': x.configName,
        'configType': x.configType,
        'configDataStatus': x.configDataStatus,
        'vehicleType': x.vehicleType,
        'actionTakenBy': x.actionTakenBy,
        'createdBy': x.createdBy,
        data: x
      }));

      this.packageDataSource = this.packageDetails; // Ensure the source is updated
      this.PAGES=x.totalPages
      this.isLoading = false;
    });
  }

  updateSearchModel($event: string) {
    const text = $event?.toLowerCase();
  
    if (text) {
      this.searchVehicles = this.filteredVehicles.filter((x: any) => {
        return Object.values(x).some(value =>
          typeof value === 'string' && value.toLowerCase().includes(text)
        );
      });
    } else {
      this.searchVehicles = this.filteredVehicles;
    }

      this.vehicles = this.searchVehicles
  
    // this.vehicles = PaginationComponent.processPages(this.searchVehicles, 0, this.selectedPageSize);
    // this.PAGES = Math.ceil(this.searchVehicles.length / this.selectedPageSize);
    // this.CURR_PAGE = 1;
  
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }
  
  

  getAllVehicles() {
    this.vehicleTypeResourceService.getAllVehicleTypesUsingGET1(0,2000).subscribe((x: any) => {
      this.vehiclesList = x.content;
      this.filteredVehicles = [];
      // this.pageSizeOptionsSelection();
      this.resetPagination();
    })
  }

  toggleSelectAll(){
      if (this.isAllSelected) {
        this.unSelectAllVehicles();
      } else {
        this.selectAllVehicles();
      }
      this.isAllSelected = !this.isAllSelected;
  
  }


  unSelectAllVehicles() {
    let option = {
      key: 'Clear all selection'  
    }
    this.selectedVehicleViewOptions('event', option);
  }

  getVehiclesByVehicleType(vehicleType) {
    let customerId = this.intercom.getPersist('selectedCustomer');
    let filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${customerId.customerId}},{\"device_type_id\":${vehicleType?.vehicleTypeId}}]}`
      };
    this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000).subscribe(res => {
      console.log(res);
      let res1:any = res
      res1.content = res1.content.map(ele => {
          return {
          vehicleId : ele.deviceId,
          chassisNo: ele.serialNo,
          vin: ele.serialNo,
          engineNo: ele.deviceType,
          isActive: true
        }
      });

      let vehiclesForfilter = res1['content'].map((y: any) => {
          return { ...y, isChecked: false }
        });
        this.filteredVehicles = vehiclesForfilter;
        this.vehicles = [...this.filteredVehicles]; 
        
        if (this.filteredVehicles.length === 0) {
          this.clearAllSelectedVehicles();
        } else {
          setTimeout(() => {
            this.selectAllVehicles();
          }, 500);
        }
    })

    // this.vehicleResourceService?.vehiclesByVehicleTypeUsingPOST({}, vehicleType?.vehicleTypeId, 0, 2000)
    //   ?.subscribe?.((x: any) => {
    //     let vehiclesForfilter = x['content'].map((y: any) => {
    //       return { ...y, isChecked: false }
    //     });
    //     this.filteredVehicles = vehiclesForfilter;
    //     this.vehicles = [...this.filteredVehicles]; 
        
    //     if (this.filteredVehicles.length === 0) {
    //       this.clearAllSelectedVehicles();
    //     } else {
    //       setTimeout(() => {
    //         this.selectAllVehicles();
    //       }, 500);
    //     }
    //   });
  }

  checkPageValidation() {
    if (this.packageDataCount > 0 && this.createCampaignData.devices.length > 0) {
      this.isDisabled = false;
    }
    else {
      this.isDisabled = true;
    }
    this.contentOptions.isDisabled = this.isDisabled;
  }

  packageSelectedEvent(event) {
    if (event != undefined) {
      this.createCampaignData.packageData = event?.data;
      this.packageDataCount = [event].length;
      localStorage.setItem('selectedConfigPackageId', JSON.stringify(event));
      this.packageSelectedCheck = true;
      this.selectedVehicles = []; 
      this.selectedDevicesCount = this.selectedVehicles.length;  
      this.selectedVehicleType = event.data.vehicleType;
      
    this.selectVehicleType(); 
    this.configurationType = event?.data?.configType;
    } else {
      this.packageSelectedCheck = false;
      this.packageDataCount = 0;
      localStorage.removeItem('selectedConfigPackageId');
    }
    // this.checkPageValidation();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getAllPackages()
    }

  checkTabAfterValue(createDBtn) {
    // this.contentOptions.createBtn = createDBtn.createBtn
    // this.contentOptions.isDisabled = createDBtn.isDisabled
  }

  //vehicles section
  resetPagination() {
    this.vehicles = PaginationComponent.processPages(this.filteredVehicles, this.PAGES, this.selectedPageSize)
    this.PAGES = this.vehicles.length;
    this.CURR_PAGE = 1;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  afterSelectingAssetType(event) {
    if (event) {
      this.selectedVehicleType = event;
      this.getVehiclesByVehicleType(this.selectedVehicleType)
    }
  }

  openConfirmationPopup(type, title, desc) {
    const successPopup = this.dialog.open(PopupPocComponent, {
      data: {
        title: title,
        description: desc,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        if (type === 'ASSET_MAPPING') {
          this.afterResetAssetMapping();
        }
      }
    });
  }

  resetAssetMappingFilters() {
    if (this.selectedVehicleType) {
      const title = 'Confirm Asset Mapping Reset';
      const desc = 'Are you sure want to reset asset mapping details ?';
      const type = 'ASSET_MAPPING';
      this.openConfirmationPopup(type, title, desc);
    }
  }

  afterResetAssetMapping() {
    this.elAssetType?.resetLabel();
    this.selectedVehicleType = '';
    this.vehicles = [];
    this.filteredVehicles = [];
    this.searchVehicles = [];
    this.clearAllSelectedVehicles();
    this.selectedVehicles = [];
  }

  clearAllSelectedVehicles() {
    this.selectedVehicles = [];
    this.vehicles.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
    this.filteredVehicles.forEach((x: any) => {
      if (x.isChecked) {
        this.onSelectVehicle(x);
      }
      x.isChecked = false;
    });
  }

  onSelectVehicle(vehicle) {
    if (this.selectedVehicles.length && this.selectedVehicles.some(e => e.vin === vehicle.vin)) {
      this.selectedVehicles = this.selectedVehicles.filter(e => e.vin !== vehicle.vin);
    }
    else if (this.selectedVehicles.filter((x: any) => { if (x.vin === vehicle.vin) { return x } }).length) {
      this.selectedVehicles = this.selectedVehicles.filter((x: any) => { if (x.vin !== vehicle.vin) { return x } });
    } else {
      this.selectedVehicles.push(vehicle)
    }
    this.selectedDevicesCount = this.selectedVehicles.length;
  }

  onSelectVehicleView(vehicle) {
    if (this.selectedVehicleView?.length && this.selectedVehicleView?.some(e => e.vin === vehicle?.vin)) {
      this.selectedVehicleView = this.selectedVehicleView.filter(e => e.vin !== vehicle.vin);
    }
    this.onSelectVehicle(vehicle)
  }

  selectAllVehicles() {
    let option = {
      key: 'Select all vehicles'
    }
    this.selectedVehicleViewOptions('event', option);
  }

  selectedVehicleViewOptions(event, option) {
    if (option.key === 'Select all shown on page') {
      this.vehicles?.[this.CURR_PAGE - 1]?.forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectVehicle(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'Select all vehicles') {
      this.filteredVehicles.forEach((x: any) => {
        // if (!x.isChecked) {
        //   this.onSelectVehicle(x);
        // }
        x.isChecked = true;
      });
      this.selectedVehicles=this.filteredVehicles
    } else if (option.key === 'Clear page selection') {
      this.vehicles?.[this.CURR_PAGE - 1]?.forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectVehicle(x);
        }
        x.isChecked = false;
      });
    } else if (option.key === 'Clear all selection') {
      this.filteredVehicles.forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectVehicle(x);
        }
        x.isChecked = false;
      });
    }
    this.showVehicleMenu = false;
  }

  setSelectedVehicles(x: any) {
    this.selectedVehicles = [...x];
    this.selectedVehicleView = this.selectedVehicles;
  }

  afterVehicleSortTypeSelected(event) {
    if (event.key === 'Sort by Descending') {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['chassisNo'].includes(event.value)) {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedVehicleView = this.selectedVehicleView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }
  updateSelectedSearchModelForVehicle($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedVehicleView = this.selectedVehicles.filter((x: any) =>
        Object.values(x).some(value =>
          typeof value === 'string' && value.toLowerCase().includes(text)
        )
      );
    } else {
      this.selectedVehicleView = this.selectedVehicles;
    }
  }
  
  showSelectAssetTypeMessage() {
    let show = true;
    if (this.selectedVehicleType) {
      show = false;
    }
    return show;
  }


  onSortTriggerClicked(event: any) {
    this.sortCondition = this.transformSortingObject(event)
    this.getAllPackages()
  }

  onSearchTriggerClicked(event: any) {
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;
    this.campPagination?.resetPage();
    this.getAllPackages()
  }

  transformSortingObject(source) {
    if (source?.direction !== null && source?.direction !== undefined && source?.direction !== "") {
      return [{
        direction: source.direction,
        field: source.active
      }];
    } else {
      return [];
    }

  }

  transformSearchPayload(source) {
    let transformed = {};
    let skipSearch = ["campaignType", "contentType", "otaCampaignType", "priority"]
    Object.keys(source).forEach(key => {
      if (skipSearch.indexOf(key) === -1) {
        if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
          transformed[key] = { field: key, value: source[key] };
        }
      }
    });
    return transformed;
  }
}
