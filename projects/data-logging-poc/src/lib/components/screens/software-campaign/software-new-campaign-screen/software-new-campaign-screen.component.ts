import {
  AfterViewInit,
  Component,
  OnChanges,
  OnInit,
  SimpleChange,
  SimpleChanges,
  ViewChild,
  Input,
  EventEmitter,
  Output,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import {
  CampaignRequestResourceService,
  PackageCreationResourceService,
  PackageVersionResourceService,
  DeviceTypeControllerService,
  DeviceGroupControllerService,
  DeviceControllerService,
  VehicleResourceService,
  CompanyResourceService,
  VehicleRegistrationControlllerService,
  PageOfVehicleResponseDTO,
} from "api-lib-poc";
import * as Atlas from "azure-maps-control";
import * as AtlasDrawingTools from "azure-maps-drawing-tools";
import { PaginationComponent, PopupComponent, UserAuthorityPaccarPoc } from "common-lib";
import { IntercomService, TimezoneService } from "common-lib";
import { TOASTER_TYPES } from "common-lib";
import { CreateCampaignPopupComponent } from "../../../shared/create-campaign-popup/create-campaign-popup.component";
import { CreateSoftwareCampaignComponent } from "../create-software-campaign/create-software-campaign.component";
import { UntypedFormGroup } from "@angular/forms";
declare let FullscreenControl;

@Component({
  selector: "lib-soft-new-campaign-screen",
  templateUrl: "./software-new-campaign-screen.component.html",
  styleUrls: ["../../common-screen.scss", './software-new-campaign-screen.component.scss'],
})
export class SoftwareNewCampaignScreenComponent
  implements OnInit, AfterViewInit {
  isDisabled: boolean = true;
  createDBtn = "Create Campaign";
  contentOptions = {
    createBtn: this.createDBtn,
    cancleBtn: "Cancel",
    tab: ["New Campaign"],
    onCreateClicked: this.createCampaign.bind(this), // Bind the method here
    onCancleClicked: this.goBack.bind(this),
    isDisabled: this.isDisabled,
    createPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN,
    cancelPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN
  };
  @Input() newCampaignForm: UntypedFormGroup;
  @ViewChild("swcDeviceType") elDeviceType: any;
  @ViewChild("swcConnectionState") elConnectionState: any;
  @ViewChild("swcFaultSelection") elFaultSelection: any;
  @ViewChild("swcOperationalState") elOperationalState: any;
  @ViewChild("dgnRowPerPage") elPerPage: any;
  @ViewChild("newCamp") elPagination: any;

  showView = "grid";
  showMtCheckbox = true;
  selectedConState: string;
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];
  activeTab: string = "Software Package";

  tabs = [
    "Software Package",
    "Accelera Model",
    "Campaign",
  ];
  packageDetails = [];
  selectedDeviceOption: string;
  selectedDeviceType: string;
  selectedVehicleType: string;
  devices = [];
  vehicles = [];
  filteredDevices: any;
  deviceGroups = [];
  selectedFaultsStatus: any;
  selectedOperationalStatus = "Any Status";
  searchModel: string = '';
  mapEnabled = false;
  goClicked = false;
  checked: any;
  deviceTypes = [];
  vehicleTypes = [];
  isLoading: boolean = true;
  packageDataSource =[]
  filterCriteria = {
    deviceTypeId: "",
    selectedConnectionStatus: "",
    selectedFaultsStatus: "",
    selectedOperationalStatus: "",
    location: {},
    selectedBusIds: "",
    selectedAgencies: "",
    selectedFacilities: "",
    selectedDevicePositions: "",
    selectedOperators: "",
    selectedStations: "",
    selectedSubStations: "",
    selectedStationDevicePosition: "",
    selectedGateArray: "",
    selectedArrayPosition: "",
  };
  selectedDevice = "";
  listOptions = {
    sortKeys: ["groupName", "deviceCount"],
    sortLabels: ["DEVICE GROUP NAME", "DEVICE COUNT"],
    list: [{}],
    paginationEnabled: true,
  };
  rows = [];
  theme: any;
  isAllSelected: boolean = true;
  selectedDeviceView: any;
  selectedVehicleView: any;
  createCampaignData = {
    packageName: "",
    contentType: "SOFTWARE",
    devices: [],
    packageData: {},
    deviceGroupId: null,
    targetType: "",
    targetTypeId: null,
  };
  packageDataCount: number = null;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  

  CARD_PAGES = 1;
  CARD_PER_PAGE = 15;
  CARD_CURR_PAGE = 1;


  conectionStatuses = [
    {
      status: "Any Status",
    },
    {
      status: "Connected",
    },
    {
      status: "Disconnected",
    },
  ];

  packageSelectedCheck: boolean = false;
  @ViewChild("child") child: any;
  @ViewChild("forCampBtnValue") forCampBtnValue: any;
  sortOptions = [
    {
      key: "Sort by Ascending",
      value: "vin",
    },
    {
      key: "Sort by Descending",
      value: "vin",
    },
  ];
  sortOptionsForBusValidator = [
    {
      key: "Sort by Ascending",
      value: "title",
    },
    {
      key: "Sort by Descending",
      value: "title",
    },
  ];

  sortOptionsForTVM = [
    {
      key: "Sort by Ascending",
      value: "title",
    },
    {
      key: "Sort by Descending",
      value: "title",
    },
  ];

  sortOptionsForGATE = [
    {
      key: "Sort by Ascending",
      value: "title",
    },
    {
      key: "Sort by Descending",
      value: "title",
    },
  ];
  selectOptions = [
    {
      key: "Select all vehicles",
    },
    {
      key: "Clear all selection",
    },
  ];
  dataViewOptions = [
    {
      key: "Operational Status",
    },
    {
      key: "Fault Status",
    },
    {
      key: "Agency Name",
    },
    {
      key: "Operator Name",
    },
    {
      key: "Facility Name",
    },
    {
      key: "Bus ID",
    },
    {
      key: "Device Position",
    },
  ];
  sortType = [];
  searchSelectedModel: string = '';
  filteredSelectedDevices: any;
  selectedDevicesForFilter: any = [];
  devicesForFilter: any = [];

  createCampaignPayload = {};
  @ViewChild("menu") menu;
  @ViewChild(CreateSoftwareCampaignComponent)
  private childComponent: CreateSoftwareCampaignComponent;

  @Input() public showMenu = false;
  selectedBusIds = [];
  agencies = [];
  selectedAgency: any;
  selectedOperator: any;
  operators = [];
  busIds = [];
  selectedBusId: any;
  facilities = [];
  selectedFacility: any;
  busPositions = [];
  devicePositions = [];
  isHierarchyDisabled = true;
  isDevicePosition = true;
  currentSelectedFilter = "";
  hierarchyOrder = [
    "agency",
    "operator",
    "facility",
    "busId",
    "devicePosition",
  ];
  devicesFound = 0;
  selectedDeviceGroup: any;
  selectCols = [
    {
      name: "Operational Status",
      value: "operationalStatus",
      selected: true,
    },
    {
      name: "Fault Codes",
      value: "activeFaults",
      selected: true,
    },
    {
      name: "Agency Name",
      value: "agencyName",
    },
    {
      name: "Operator Name",
      value: "operatorName",
    },
    {
      name: "Facility Name",
      value: "facilityName",
    },
    {
      name: "Bus ID",
      value: "busId",
    },
    {
      name: "Device Position",
      value: "position",
    },
    {
      name: "Station Name",
      value: "stationName",
    },
    {
      name: "Sub Station Name",
      value: "subStationName",
    },
    {
      name: "Station Device Position",
      value: "stationDevicePosition",
    },
    {
      name: "Gate Array Name",
      value: "arrayName",
    },
  ];
  cols = [];
  selectedTableColumn: any = "2 : Values Selected";
  currentDeviceType: any;
  stations = [];
  selectedStation: any;
  subStation = [];
  selectedSubStation: any;
  stationDevicePositions = [];
  selectedStationDevicePosition: any;
  gateArray = [];
  selectedGateArray: any;
  arrayPositions = [];
  selectedArrayPosition: any;
  selectedPackage: {};
  selectedDevicesCount: number = 0;
  createCampaignPayloadFilterCriteria: string = "";
  vehicleIds: any[];
  checkedVehicles: any[];
  selectedFilteredVehicles: any[];
  displayedCols: any = ['Software', 'Version', 'Description', 'Vehicle Type  / Device Type', 'Effective Date', 'Approved By']
  vehicleHierarchy: any = {};
  totalVehicles: any = [];
  totalCheckedVehicles: any = [];
  unselectVehicleOnPageClicked: any = [];
  totalPackageData: any;
  selectedCustomerName=[]
  companyGroup=[]
  selectedCompany:string
  selectedCompantlist:any=[]
  vehicleTypeId
  deviceEvent
  oemCustomers = [];
  dealerCustomers = [];
  fleetCustomers = [];

  selectedPackageDetails:any
  sortCondition : any =  [];
  searchCondition : any = {};

  customColumns: any = [ 
        { field: "noFilter" ,visible: true, width: '0px'},
        { field: "select",visible: true, width: '80px'},
        { field: "title", header: "Software", customTemplate:"software", sortable: true, searchable: true ,visible: true,width:"300px"},
        { field: "version", header: "Version", sortable: true, searchable: true ,visible: true,},
        { field: "description", header: "Description", sortable: true, searchable: true ,visible: true},
        { field: "vehicleType", header: "Vehicle Type", sortable: true, searchable: true ,visible: true,},
        { field: "deviceType", header: "Device Type", sortable: true, searchable: true ,visible: true,},
        { field: "activationTime", header: "Effective Date", sortable: true,searchable: false ,visible: true,},
        { field: "actionTakenBy", header: "Approved By", sortable: true, searchable: true ,visible: true,},
      ];
  searchRetain: boolean=false

  constructor(
    public intercom: IntercomService,
    public router: Router,
    public timezoneService: TimezoneService,
    public dialog: MatDialog,
    public packageCreationResourceService: PackageCreationResourceService,
    public packageVersionResourceService: PackageVersionResourceService,
    public deviceTypeControllerService: DeviceTypeControllerService,
    public vehicleService: VehicleResourceService,
    public companyResourceService: CompanyResourceService,
    public vehicleRegistrationControlllerService:VehicleRegistrationControlllerService
  ) {
    this.cols = ["operationalStatus", "activeFaults"];
  }
  ngAfterViewInit(): void {
    if (localStorage.getItem('selectedPackageVersionId')) {
      this.createCampaignData['packageData'] = JSON.parse(localStorage.getItem('selectedPackageVersionId'))['data'];
      this.packageDataCount = 1;

      this.createCampaignPayload['pkgId'] = this.intercom?.getPersist('selectedPackageVersionId')?.data?.pkgVersionId;
      this.createCampaignPayload['pkgTitle'] = this.intercom?.getPersist('selectedPackageVersionId')?.data?.pkgDataRespDTO?.packageTitle;
      this.createCampaignPayload['pkgVersion'] = this.intercom.getPersist('selectedPackageVersionId')?.data?.version;
      this.createCampaignPayload['title'] = this.intercom.getPersist('selectedPackageVersionId')?.data?.pkgDataRespDTO?.packageTitle;

      this.createCampaignPayload['activationTime'] = this.intercom.getPersist('selectedPackageVersionId').data?.activationTime;

      this.contentOptions.isDisabled = false;
    }
    else {
      this.contentOptions.isDisabled = true;
    }
  }

  afterColSelect(event) {
    this.cols = [...event.split(",")];
  }


  async afterSelectingCompanylist(event){

    this.oemCustomers = [];
    this.dealerCustomers = [];
    this.fleetCustomers = [];

    this.selectedCompantlist.forEach(cust => {
      cust['selected'] = false;
      if (event.includes(cust.name)) {
        cust['selected'] = true;
        if (cust.userId === "Oem") {
          this.oemCustomers.push(cust.name);
        } else if (cust.userId === "Dealer") {
          this.dealerCustomers.push(cust.name);
        } else if (cust.userId === "Fleet") {
          this.fleetCustomers.push(cust.name);
        }
      }
    });
    await this.getvehiclesByVehicleTypeUsingGET(this.vehicleTypeId);
    this.afterSelectingDeviceType(this.deviceEvent);
    this.getCompanylist(this.selectedCompany)
  }


  afterClosingCompanylist(event){

    this.selectedCompantlist = [...this.selectedCompantlist];
  }

  afterCompanySelected(event){
    this.selectedCompany=event.companyGroupName
    this.getCompanylist(event.companyGroupName)
   
  }

  changeView(view: string) {
    // for only toggleing the devices once in list view
    if (view == 'list') {
      this.totalVehicles?.forEach(vehicle => {
        vehicle['toggled'] = false;
      })
    }
    this.showView = view;
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule("software-mgmt");
    this.intercom.setPersist('filtersModel',[])
    this.getAllPackages();
    // this.getVehicleTypes();
    this.getCompanyGroup()

    document.addEventListener("click", (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
  }

  createCampaign() {
    if (this.activeTab === "Software Package") {
      if (this.packageDataCount === null || this.packageDataCount === 0) {
        this.contentOptions.isDisabled = true;
        this.intercom.showToaster(
          "Package Error",
          `Please select a package to continue`,
          TOASTER_TYPES.ERROR
        );
        return;
      }
      this.selectedPackage = this.createCampaignData.packageData;
      this.activeTab = "Accelera Model";
      this.selectedTab("Accelera Model");
      this.child?.selectTab(1);
      this.forCampBtnValue?.changeSftCampBtn();
      this.resetPaginationPackage();
    } else if (this.activeTab === "Accelera Model") {

      if (this.selectedDeviceType == "" ||
        !this.selectedDeviceType ||
        !this.vehicleIds.length || !this.totalCheckedVehicles.length || !this.selectedDevicesCount) {
        this.child?.selectTab(1);
        this.intercom.showToaster(
          "Campaign Error",
          `Please select vehicle type, vehicle, device type and devices to continue.`,
          TOASTER_TYPES.ERROR
        );
        return;
      }

      this.contentOptions.createBtn = "Create Campaign";
      this.child?.selectTab(2);
      this.activeTab = "Campaign";
      this.selectedTab("Campaign");
    }
    this.childComponent?.onCreateCampaignClicked();
  }
  toggleSelectAll() {
    if (this.isAllSelected) {
      this.unselectAllVehicles(this.totalVehicles);
    } else {
      this.selectAllVehicles(this.totalVehicles);
    }
    this.isAllSelected = !this.isAllSelected;
  }

  goBack() {
    this.router.navigateByUrl("/screens/campaign-management/software-list");
  }

  selectedTab(tab) {

    if (
      tab === "Software Package" &&
      (this.packageDataCount > 0)
    ){
      this.CURR_PAGE = 1;
      this.searchRetain=true
      this.getAllPackages()
    }
    if (
      tab != "Software Package" &&
      (this.packageDataCount === null || this.packageDataCount === 0)
    ) {
      this.child?.selectTab(0);
      this.intercom.showToaster(
        "Package Error",
        `Please select a package to continue`,
        TOASTER_TYPES.ERROR
      );
      return;
    }

    if (
      tab === "Campaign" &&
      (this.selectedDeviceType == "" ||
        !this.selectedDeviceType ||
        !this.vehicleIds.length || !this.totalCheckedVehicles.length || !this.selectedDevicesCount)
    ) {
      this.child.selectTab(1);
      this.intercom.showToaster(
        "Campaign Error",
        `Please select vehicle type, vehicle, device type and devices to continue.`,
        TOASTER_TYPES.ERROR
      );
      return;
    }

    this.activeTab = tab;
    if (tab === "Accelera Model") {
      if (this.selectedDeviceType || this.selectedDevicesCount) {
        this.contentOptions.isDisabled = false;
      } else {
        this.contentOptions.isDisabled = true;
      }
      this.selectedVehicleView = null;
      this.searchModel = null;
      this.resetPagination();
    } else if (tab === "Campaign") {
      this.CURR_PAGE = 1;
      this.PAGES = this.packageDataSource.length;
      this.changeView('grid');
    }
  }


  getCompanyGroup(){
    this.companyResourceService?.getAllCompanyGroupsUsingGET().subscribe(
      (response: any) => {
             this.companyGroup=response
             this.selectedCompany=(this.companyGroup && this.companyGroup[0] && this.companyGroup[0].hasOwnProperty('companyGroupName')) ? this.companyGroup[0].companyGroupName: '';
             this.getCompanylist(this.selectedCompany)
 
      },
      (error) => {

        this.companyGroup=[]
        this.selectedCompany=""
      })
    
  }
  

  getCompanylist(data){


    this.vehicleRegistrationControlllerService?.getOemDealerFleetDataUsingGET(data).subscribe(
      (response: any) => {

        const details=response
    
    
         this.selectedCompantlist=[]
          for (let key in details) {
            if (Array.isArray(details[key])) {
              details[key].forEach(item => {
                if (item.trim() !== "") {
                this.selectedCompantlist.push({
                  name: item,
                  userId: key.charAt(0).toUpperCase() + key.slice(1)
                });
              }
              });
            }
          }

        },
        (error) => {
  
          this.selectedCompantlist=[]
        })

    
  }

  getAllPackages() {
    if (!this.intercom.getPersist('userData')?.authorities?.includes(UserAuthorityPaccarPoc.PACKAGES.VIEW_S_W_PACKAGE_LIST_AND_SUMMARY)) {
      this.getAllPackagesForNonAdmin();
    } else {
      this.getAllPackagesForAdmin();
    }
  }

  getAllPackagesForNonAdmin() {
    let filter_criteria = `{\"$and\":[{\"\approval_status":\"APPROVED\"},{\"\login":\"${this.intercom.getPersist('userData')?.login}\"}]}`
    this.isLoading = true;
    this.packageCreationResourceService.getAllUsersPackagesUsingPOST({
      filterCriteria: filter_criteria
    }, 0, 2000)?.subscribe((x: any) => {
      this.isLoading = false;
      if (!x.content.length) {
        return;
      }
      this.afterPackageAPIResponse(x);
      if(localStorage.getItem("selectedPackageVersionId")){
        this.packageSelectedEvent(JSON.parse(localStorage.getItem("selectedPackageVersionId")));
      }
    }, err => {
      this.isLoading = false;
    });
  }

  getAllPackagesForAdmin() {
    this.isLoading = true;
    this.packageDataSource=[]
    let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    this.packageVersionResourceService?.getAllPkgDetailsUsingPost(payload,"APPROVED")?.subscribe({
        next: (x: any) => {
          this.isLoading = false;
          if (!x.content.length) {
            return;
          }
          this.afterPackageAPIResponse(x);
          if(localStorage.getItem("selectedPackageVersionId")){
          this.packageSelectedEvent(JSON.parse(localStorage.getItem("selectedPackageVersionId")));
        } 
        },
        error: (error) => {
          this.isLoading = false;
        },
        complete: () => {
          this.isLoading = false;
        },
      });
  }

  afterPackageAPIResponse(x) {
    x.content.sort((a, b) => b?.updatedOn?.localeCompare(a.updatedOn));
    this.packageDetails = x.content.map((x: any) => {
      return {
        "title": x.pkgDataRespDTO.packageTitle,
        "version": x.version,
        "description": x.description,
        "vehicleType":x.pkgDataRespDTO.vehicleType,
        "deviceType":x.pkgDataRespDTO.deviceType,
        "activationTime": this.timezoneService.formatDateToString(x.activationTime),
        "actionTakenBy": x.actionTakenBy,
        data: x,
      };
    });
    this.packageDataSource=this.packageDetails
    this.totalPackageData = JSON.parse(JSON.stringify(this.packageDataSource))
    this.PAGES=x.totalPages
  }

  resetPaginationPackage() {
    this.CURR_PAGE = 1;
    this.PAGES = this.packageDataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;
    this.CURR_PAGE = 1;  
    this.elPagination?.resetPage();
    this.getAllPackagesForAdmin()
  }


  
  getvehiclesByVehicleTypeUsingGET(vehicleTypeId) {
    return new Promise((resolve, reject) => {
      let vehicleReqDto = {}
      if(this.dealerCustomers.length>0){
        vehicleReqDto['dealer'] =  this.dealerCustomers
      }
      if(this.fleetCustomers.length>0){
        vehicleReqDto['fleet'] =  this.fleetCustomers
      }
      if(this.oemCustomers.length>0){
        vehicleReqDto['oem'] =  this.oemCustomers
      }
      this.vehicleService
        .vehiclesByVehicleTypeUsingPOST(vehicleReqDto, vehicleTypeId,0,2000)
        .subscribe({
          next: (response) => {
            const vehicles = response['content'];
            const pageOfVehicles: PageOfVehicleResponseDTO = {
              content: vehicles,
              empty: response.empty,
              first: response.first,
              last: response.last,
              number: response.number,
              numberOfElements: response.numberOfElements,
              size: response.size,
              sort: response.sort,
              totalElements: response.totalElements,
              totalPages: response.totalPages,
            };
  
            this.vehicleIds = [];
            this.checkedVehicles = [];
            this.totalCheckedVehicles = [];
            vehicles?.forEach((vehicle) => {
              vehicle["isChecked"] = true;
              vehicle["connectionState"] = "Connected";
              vehicle["serialNo"] = vehicle["vin"];
              this.vehicleIds.push(vehicle.vehicleId);
            });
            this.totalVehicles = [...vehicles];
            this.totalCheckedVehicles = [...vehicles];
            this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
            this.createCampaignPayload["filterCriteria"] =
              this.createCampaignPayloadFilterCriteria;
            this.resetPagination();
            resolve(pageOfVehicles);
          },
          error: (error) => {
            console.log(error);
            const emptyPageOfVehicles: PageOfVehicleResponseDTO = {
              content: [],
              empty: true,
              first: true,
              last: true,
              number: 0,
              numberOfElements: 0,
              size: 0,
              sort: null,
              totalElements: 0,
              totalPages: 0,
            };
  
            this.vehicleIds = [];
            this.checkedVehicles = [];
            this.totalCheckedVehicles = [];
            this.totalVehicles = [];
            this.totalCheckedVehicles = [];
            this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[]}}`;
            this.createCampaignPayload["filterCriteria"] = this.createCampaignPayloadFilterCriteria;
            this.resetPagination();
            resolve(emptyPageOfVehicles);  // Resolve with empty data
          },
        });
    });
  }

  getAllVehiclesByVehicleId(vehicleTypeId) {
    return new Promise((resolve, reject) => {
      let vehicleReqDto = {}
      if(this.dealerCustomers.length>0){
        vehicleReqDto['dealer'] =  this.dealerCustomers
      }
      if(this.fleetCustomers.length>0){
        vehicleReqDto['fleet'] =  this.fleetCustomers
      }
      if(this.oemCustomers.length>0){
        vehicleReqDto['oem'] =  this.oemCustomers
      }
      this.vehicleService
        .vehiclesByVehicleTypeUsingPOST(vehicleReqDto,vehicleTypeId,0,2000)
        .subscribe({
          next: (vehicles:any) => {
            this.vehicleIds = [];
            this.checkedVehicles = [];
            this.totalCheckedVehicles = [];
            vehicles = vehicles['content'];
            vehicles?.forEach((vehicle) => {
              vehicle["isChecked"] = true;
              vehicle["connectionState"] = "Connected";
              vehicle["serialNo"] = vehicle["vin"];
              this.vehicleIds.push(vehicle.vehicleId);
            });
            this.totalVehicles = [...vehicles];
            this.totalCheckedVehicles = [...vehicles];
            this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
            this.createCampaignPayload["filterCriteria"] =
              this.createCampaignPayloadFilterCriteria;
            this.resetPagination();
            resolve(vehicles);
          },
          error: (error) => {
            console.log(error);
            reject(error);
          },
        });
    });
  }

  async afterSelectingVehicleType(event) {
    this.selectedDeviceType = null;
    this.selectedVehicleType = null;
    this.createCampaignPayload["deviceType"] = "";
    this.createCampaignPayload["deviceTypeId"] = "";
    this.selectedVehicleType = event.vehicleType;
    this.createCampaignPayload["vehicleType"] = event.vehicleType;
    this.createCampaignPayload["vehicleTypeId"] = event.vehicleTypeId;
    this.vehicleTypeId=event.vehicleTypeId
    this.deviceEvent=event
    // this.getDeviceTypes(event.vehicleTypeId);
    await this.getAllVehiclesByVehicleId(event.vehicleTypeId);
    this.afterSelectingDeviceType(event);
  }

  getDevicesForVehicles(event) {
    this.selectedDevicesCount = 0;
    this.vehicleHierarchy = {};
    let payload = {
      "deviceTypeId": +event.deviceTypeId,
      "vehicleIds": [],
    }
    if(this.selectedPackageDetails?.pkgDataRespDTO?.deviceType === "TCU"){
      let kversion = this.selectedPackageDetails?.version.match(/_K(\d+)/)[1];
      let sversion = this.selectedPackageDetails?.version.match(/_S(\d+)/)[1];
      if(kversion !== undefined && kversion !== null && sversion !== undefined && sversion !== null){
        payload['kpitVersion'] = parseInt(kversion)
        payload['sauconVersion'] = parseInt(sversion);
        payload['deviceTypeName'] = this.selectedPackageDetails?.pkgDataRespDTO?.deviceType 
      }
    }
    else if(this.selectedPackageDetails?.pkgDataRespDTO?.deviceType === "SCM"){
      let kversion = this.selectedPackageDetails?.version;
      if(kversion !== undefined && kversion !== null){
        payload['pkgVersion'] = kversion;
        payload['deviceTypeName'] = this.selectedPackageDetails?.pkgDataRespDTO?.deviceType
      }
    }
    else if(this.selectedPackageDetails?.pkgDataRespDTO?.deviceType === "BMS"){
      let kversion = this.selectedPackageDetails?.version;
      if(kversion !== undefined && kversion !== null){
        payload['pkgVersion'] = kversion;
        payload['deviceTypeName'] = this.selectedPackageDetails?.pkgDataRespDTO?.deviceType;
      }
    }
    this.totalCheckedVehicles?.forEach(vehicle => {
      payload.vehicleIds.push(vehicle.vehicleId);
    })

    this.deviceTypeControllerService?.getSelectedVehicleDevicesUsingPOST(payload)?.subscribe({
      next: (response) => {
        this.intercom.setPersist("selectedVehicle", response);
        this.totalCheckedVehicles?.forEach((vehicle, index) => {
          vehicle.devices = [];
          vehicle['deviceType'] = event.deviceType;
          this.vehicleHierarchy[vehicle.vehicleId] = { 'vin': vehicle.vin, devices: {} };
          response?.content?.forEach(res => {
            if (res.vin == vehicle.vin) {
              res?.devices?.forEach(device => {
                this.selectedDevicesCount++;
                device['isChecked'] = true;
                this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
              })
              vehicle.devices = res.devices;
            }
          })
        })
        let filterdVehicle = this.totalVehicles.filter(vehicle => vehicle.devices && vehicle.devices.length > 0)
        this.totalVehicles = [...filterdVehicle];
        let checkedFitlerVehicles = this.totalCheckedVehicles.filter(vehicle => vehicle.devices && vehicle.devices.length > 0)
        this.totalCheckedVehicles = [...checkedFitlerVehicles]
        this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
        this.selectedVehicleView = null;
        this.unselectVehicleOnPageClicked = [];
        this.searchModel = '';
        this.resetPagination()
      },
      error: (error) => {
        console.error(error);
      }
    })
  }

  afterSelectingDeviceType(event) {
    this.selectedDeviceType = event.deviceType;
    this.createCampaignData.packageData["vehicleType"] =
      this.selectedVehicleType;
    this.createCampaignData.packageData["deviceType"] = this.selectedDeviceType;
    this.contentOptions.isDisabled = false;
    this.createCampaignPayload["deviceType"] = event.deviceType;
    this.createCampaignPayload["deviceTypeId"] = event.deviceTypeId;
    this.getDevicesForVehicles(event);
  }

  updateSearchModel($event: string) {
    const text = $event?.toLowerCase();
    if (text) {
      this.selectedVehicleView = this.totalVehicles.filter((x: any) => {
        if (x.vin.toLowerCase().includes(text)) {
          return x;
        }
      });
      this.checkedVehicles = this.totalCheckedVehicles;
      this.selectedVehicleView = [...this.selectedVehicleView]
      if(!this.selectedVehicleView.length){
        this.selectedVehicleView = undefined;
      }
    } else {
      this.selectedVehicleView = undefined;
    }
  }

  updateSelectedSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedFilteredVehicles = this.totalCheckedVehicles.filter((x: any) => {
        if (x?.vin?.toLowerCase()?.includes(text)) {
          return x;
        }
      });
    } else {
      this.selectedFilteredVehicles = undefined;
    }
  }

  afterSelectingSortParams(event, type?: any) {
    let previousSortKey = [];
    previousSortKey = [...this.sortType];
    this.sortType = [];
    const isSortViewClicked = true;
    if (event.key === "Sort by Operational Status") {
      this.sortType.push("operational_status:asc");
    } else if (event.key === "Sort by Fault Status") {
      this.sortType.push("fault_status:asc");
    } else if (event.key === "Sort by Ascending") {
      if (type === "deviceGroup") {
        this.sortType.push("serial_no,asc");
      } else {
        this.sortType.push("serial_no,asc");
      }
    } else if (event.key === "Sort by Descending") {
      if (type === "deviceGroup") {
        this.sortType.push("serial_no,desc");
      } else {
        this.sortType.push("serial_no,desc");
      }
    } else if (event.key === "Sort by Agency Name") {
      this.sortType.push("agency_name:asc");
    } else if (event.key === "Sort by Operator Name") {
      this.sortType.push("operator_name:asc");
    } else if (event.key === "Sort by Facility Name") {
      this.sortType.push("facility_name:asc");
    } else if (event.key === "Sort by Bus ID") {
      this.sortType.push("vehicle_id:asc");
    } else if (event.key === "Sort by Device Position") {
      this.sortType.push("position:asc");
    } else if (event.key === "Sort by Station Name") {
      this.sortType.push("station_name:asc");
    } else if (event.key === "Sort by Substation Name") {
      this.sortType.push("sub_station_name:asc");
    } else if (event.key === "Sort by Station Device Position") {
      this.sortType.push("position_name:asc");
    } else if (event.key === "Sort by Gate Array") {
      this.sortType.push("array_name:asc");
    }
    if (this.sortType.length > 0 && previousSortKey[0] === this.sortType[0]) {
      this.sortType[0] = this.sortType[0].replace(":asc", ":desc");
    }
  }
  afterSortTypeSelected(event) {
    if (event.key === "Sort by Descending") {
      this.selectedFilteredVehicles = this.checkedVehicles.sort((a, b) =>
        a[event.value] < b[event.value] ? 1 : -1
      );
    } else {
      this.selectedFilteredVehicles = this.checkedVehicles.sort((a, b) =>
        a[event.value] < b[event.value] ? -1 : 1
      );
    }
  }

  selectAllVehicles(vehicles) {
    this.vehicleIds = [];
    this.checkedVehicles = [];
    this.totalCheckedVehicles = [];
    this.vehicleHierarchy = {};
    this.selectedDevicesCount = 0;
    vehicles?.forEach((vehicle) => {
      vehicle["isChecked"] = true;
      vehicle["connectionState"] = "Connected";
      vehicle["serialNo"] = vehicle["vin"];
      this.vehicleIds.push(vehicle.vehicleId);
      this.checkedVehicles.push(vehicle);
      this.vehicleHierarchy[vehicle.vehicleId] = { 'vin': vehicle.vin, devices: {} };
      vehicle.devices?.forEach((device) => {
        device.isChecked = true;
        this.selectedDevicesCount++;
        this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
      })
    });
    this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
    this.totalCheckedVehicles = this.checkedVehicles
    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    this.visibleData(this.CARD_CURR_PAGE);
  }

  unselectAllVehicles(vehicles) {
    this.vehicleIds = [];
    this.checkedVehicles = [];
    this.totalCheckedVehicles = [];
    vehicles?.forEach((vehicle) => {
      vehicle["isChecked"] = false;
      vehicle["connectionState"] = "Connected";
      vehicle["serialNo"] = vehicle["vin"];
      this.vehicleHierarchy[vehicle?.vehicleId]['devices'] = {};
      vehicle?.devices?.forEach((device) => {
        device.isChecked = false;
      })
    });

    this.selectedDevicesCount = 0;
    this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    this.visibleData(this.CARD_CURR_PAGE);
  }


  selectAllShownOnPage(vehicles) {
    this.totalCheckedVehicles = [];
    this.vehicleIds = [];
    vehicles?.forEach((vehicle) => {
      vehicle["isChecked"] = true;
      this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
      vehicle?.devices?.forEach((device) => {
        device.isChecked = true;
        this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
      })
    });

    this.totalVehicles.forEach(eachVehicle => {
      vehicles?.forEach(newChecked => {
        if (eachVehicle.vehicleId === newChecked.vehicleId) {
          eachVehicle.isChecked = true;
        }

        if (eachVehicle.isChecked) {
          let checkPresent = this.totalCheckedVehicles.filter(checkedvehicle => {
            return checkedvehicle.vehicleId === eachVehicle.vehicleId;
          })

          if (checkPresent.length > 0) {
            return;
          }
          this.totalCheckedVehicles.push(eachVehicle);
          this.vehicleIds.push(eachVehicle.vehicleId);
          eachVehicle?.devices?.forEach((device) => {
            device.isChecked = true;
          })
        }
      })
    })

    this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    this.visibleData(this.CARD_CURR_PAGE);

    this.getSelectedDeviceCount();
  }

  unSelectAllShowOnPage(vehicles) {
    this.totalCheckedVehicles = [];
    this.vehicleIds = [];
    vehicles?.forEach((vehicle) => {
      vehicle["isChecked"] = false;
      this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
      vehicle?.devices?.forEach((device) => {
        device.isChecked = false;
      })
    });

    this.totalVehicles?.forEach(eachVehicle => {
      vehicles?.forEach(newChecked => {
        if (eachVehicle.vehicleId === newChecked.vehicleId) {
          eachVehicle.isChecked = false;
        }

        if (eachVehicle.isChecked) {
          let checkPresent = this.totalCheckedVehicles.filter(checkedvehicle => {
            return checkedvehicle.vehicleId === eachVehicle.vehicleId;
          })

          if (checkPresent.length > 0) {
            return;
          }
          this.totalCheckedVehicles.push(eachVehicle);
          this.vehicleIds.push(eachVehicle.vehicleId);
          // when prev page as no selected vehile and next page has
          this.unselectVehicleOnPageClicked.push(eachVehicle);
        }
        else {
          eachVehicle?.devices?.forEach((device) => {
            device.isChecked = false;
          })
          // when prev page as no selected vehile and next page has
          this.unselectVehicleOnPageClicked.push({});
        }
      })
    })

    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    this.visibleData(this.CARD_CURR_PAGE);
    this.getSelectedDeviceCount();
  }

  selectedViewOptions(event, option) {
    this.unselectVehicleOnPageClicked = [];
    if (option.key === "Select all shown on page") {

      this.selectAllShownOnPage(this.vehicles);
    } else if (option.key === "Select all vehicles") {
      this.selectAllVehicles(this.totalVehicles);
    } else if (option.key === "Clear page selection") {
      this.unSelectAllShowOnPage(this.vehicles);
    } else if (option.key === "Clear all selection") {
      this.unselectAllVehicles(this.totalVehicles);
    }
    this.showMenu = false;
  }

  checkPageValidation() {
    if (
      this.packageDataCount > 0 &&
      this.createCampaignData.devices.length > 0
    ) {
      this.isDisabled = false;
    } else {
      this.isDisabled = true;
    }
    this.contentOptions.isDisabled = this.isDisabled;
  }

  onMapClicked() {
    this.mapEnabled = !this.mapEnabled;

    setTimeout(() => {
      this.loadMap();
    }, 500);
  }

  locationQueryGen(loc) {
    let qeuryArr = [];
    if (loc.long != null) {
      qeuryArr.push(`\"long\":${loc.long}`);
    }
    if (loc.lat != null) {
      qeuryArr.push(`\"lat\":${loc.lat}`);
    }
    if (loc.radius != null) {
      qeuryArr.push(`\"radius\":${loc.radius}`);
    }
    return `{\"location\":{${qeuryArr.join(",")}}}`;
  }
  objectExists(key, value, arr) {
    return arr.some(function (el) {
      return el[key] === value;
    });
  }

  setCheckedVehiclesWhenPrevPageIsNotChecked() {
    // when prev page as no selected vehile and next page has
    let noneCheckedOnCurrentPage = true;
    this.vehicles?.forEach(vehicle => {
      if (vehicle.isChecked) {
        noneCheckedOnCurrentPage = false;
        return;
      }
    })

    if (noneCheckedOnCurrentPage) {
      this.totalVehicles?.forEach(vehicle => {
        if (vehicle.isChecked) {
          this.unselectVehicleOnPageClicked.push(vehicle);
        }
        else {
          this.unselectVehicleOnPageClicked.push({});
        }
      })
    }
  }


  filterVehicle(vehicle, notfromChildComponent = false) {
    this.unselectVehicleOnPageClicked = [];
    this.totalVehicles?.forEach((vehicleData) => {
      if (vehicleData.vehicleId == vehicle.vehicleId) {
        vehicleData.isChecked = vehicle.isChecked;
        if (vehicle.isChecked && !notfromChildComponent) {
          vehicle?.devices?.forEach((device) => {
            device.isChecked = true;
          })
        }
        else if (!vehicle.isChecked) {
          vehicle?.devices?.forEach((device) => {
            device.isChecked = false;
          })
        }

        this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
        vehicle?.devices?.forEach(device => {
          if (device.isChecked) {
            this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
          }
        })
      }
    });

    this.totalVehicles = JSON.parse(JSON.stringify(this.totalVehicles));
    let ids = this.totalVehicles.reduce((acc, vehicleData) => {
      if (vehicleData.isChecked) {
        acc.push(vehicleData.vehicleId);
      }
      return acc;
    }, []);

    this.setCheckedVehiclesWhenPrevPageIsNotChecked()

    this.totalCheckedVehicles = this.totalVehicles.filter((vehicleData) => {
      return vehicleData.isChecked;
    });

    if (this.selectedFilteredVehicles?.length) {
      this.selectedFilteredVehicles = this.totalCheckedVehicles;
    }

    this.vehicleIds = ids;
    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    if (!this.vehicleIds.length || !this.totalCheckedVehicles.length) {
      this.contentOptions.isDisabled = true;
    } else {
      this.contentOptions.isDisabled = false;
    }
    if (!this.selectedVehicleView) {
      this.visibleData(this.CARD_CURR_PAGE);
    }
    else {
      this.selectedVehicleView = this.totalVehicles.filter((x: any) => {
        if (x.vin.toLowerCase().includes(this.searchModel)) {
          return x;
        }
      });
      this.vehicles = this.totalVehicles;
      this.checkedVehicles = this.totalCheckedVehicles;
    }

    this.selectedDevicesCount = 0;
    this.totalCheckedVehicles?.forEach(vehicle => {
      vehicle?.devices?.forEach(device => {
        if (device?.isChecked) {
          this.selectedDevicesCount++;
        }
      })
    })

  }

  onCheckBoxClicked(vehicles: any, notfromChildComponent = false) {
    this.unselectVehicleOnPageClicked = [];
    this.totalCheckedVehicles = [];
    this.vehicleIds = [];
    this.totalVehicles?.forEach(vehicle => {
      vehicles?.forEach(changedVehicle => {
        if (vehicle.vehicleId == changedVehicle.vehicleId) {
          vehicle.isChecked = changedVehicle.isChecked;
          if (vehicle.isChecked && !notfromChildComponent) {
            vehicle?.devices?.forEach((device) => {
              device.isChecked = true;
            })
          }
          else if (!vehicle.isChecked) {
            vehicle?.devices?.forEach((device) => {
              device.isChecked = false;
            })
          }

          this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
          vehicle?.devices?.forEach(device => {
            if (device.isChecked) {
              this.vehicleHierarchy[vehicle?.vehicleId]['devices'][device?.deviceId] = device.serialNo;
            }
          })
        }
      })

      if (vehicle.isChecked) {
        this.totalCheckedVehicles.push(vehicle);
        this.vehicleIds.push(vehicle.vehicleId);
      }
    })

    this.setCheckedVehiclesWhenPrevPageIsNotChecked();

    this.createCampaignPayloadFilterCriteria = `{\"vehicle_id\":{\"$in\":[${this.vehicleIds}]}}`;
    this.createCampaignPayload["filterCriteria"] =
      this.createCampaignPayloadFilterCriteria;
    if (!this.vehicleIds.length) {
      this.contentOptions.isDisabled = true;
    } else {
      this.contentOptions.isDisabled = false;
    }

    if (!this.selectedVehicleView) {
      this.visibleData(this.CARD_CURR_PAGE);
    }
    else {
      this.selectedVehicleView = this.totalVehicles.filter((x: any) => {
        if (x.vin.toLowerCase().includes(this.searchModel)) {
          return x;
        }
      });
      this.checkedVehicles = this.totalCheckedVehicles;
    }

    this.selectedDevicesCount = 0;
    this.totalCheckedVehicles?.forEach(vehicle => {
      vehicle?.devices?.forEach(device => {
        if (device.isChecked) {
          this.selectedDevicesCount++;
        }
      })
    })
  }

  onSelectVehicle(vehicle) {
    this.filterVehicle(vehicle);
  }

  loadMap() {
    this.map = new Atlas.Map("geoFenceMap", {
      center: [-100.0, 41.5],
      zoom: 2,
      language: "en-US",
      view: "Auto",
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA",
      },
    });

    this.map.events.add("load", () => {
      this.map.imageSprite.add(
        "green-vehicle-icon",
        "assets/img/icon/connectedvehicle.svg"
      );
      this.map.imageSprite.add(
        "red-vehicle-icon",
        "assets/img/icon/notinoperationvehicle.svg"
      );
      this.map.imageSprite.add(
        "orange-vehicle-icon",
        "assets/img/icon/faultyvehicle.svg"
      );
      this.map.imageSprite.add(
        "grey-vehicle-icon",
        "assets/img/icon/disconnectedvehicle.svg"
      );
      let mapControls = this.map.controls.getControls();
      this.map.controls.remove(mapControls);
      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight,
      });

      this.map.controls.add(
        new FullscreenControl({
          style: "auto",
        }),
        {
          position: Atlas.ControlPosition.BottomRight,
        }
      );

      // Create an instance of the drawing manager and set drawing mode.
      this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(
        this.map,
        {
          toolbar: new AtlasDrawingTools.control.DrawingToolbar({
            position: "top-right",
            style: "light",
            buttons: ["draw-circle", "edit-geometry", "erase-geometry"],
          }),
        }
      );

      this.map.events.add(
        "drawingmodechanged",
        this.drawingManager,
        (e: any) => {
          if (e === "draw-circle") {
            this.drawingManager.getSource().clear();
          }
        }
      );
      this.map.events.add("drawingerased", this.drawingManager, (e: any) => {
        if (e === "erase-geometry") {
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add("drawingcomplete", this.drawingManager, (e: any) => {
        this.drawingManager.setOptions({
          mode: AtlasDrawingTools.drawing.DrawingMode.idle,
        });
      });

      this.getDevicessByGeofence();
    });
  }

  getDevicessByGeofence() {
    this.onClear();
    this.removeMapLayers();

    const responseData = [...this.devicesForFilter];
    const response = {};
    if (responseData && responseData.length > 0) {
      this.rows = responseData;
      this.addMarker();
    } else {
      this.rows = [];
    }
  }

  onClear(isIdle?: boolean) {
    if (this.drawingManager) {
      this.drawingManager.setOptions({
        mode: AtlasDrawingTools.drawing.DrawingMode.idle,
      });
      this.drawingManager.getSource().clear();
    }
  }

  removeMapLayers() {
    if (this.map?.layers?.getLayerById("icon-marker")) {
      this.map?.layers?.remove("icon-marker");
    }
    if (this.map?.layers?.getLayerById("symbol-layer")) {
      this.map?.layers?.remove("symbol-layer");
    }
    if (this.map?.layers?.getLayerById("cluster-bubble")) {
      this.map?.layers?.remove("cluster-bubble");
    }
  }
  addMarker() {
    this.lng = [];
    this.lat = [];
    const popupTemplate =
      '<div class="customInfobox" style="padding: 10px"><div class="name">Device ID: {id}</div> Status: {description}</div>';
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map?.sources?.add(dataSource);

    this.rows?.forEach((device) => {
      if (device.latitude !== null && device.longitude !== null) {
        const longitude = device.longitude;
        const latitude = device.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = "";
        let description = "";
        if (device.faultStatus != "None") {
          iconName = "orange-vehicle-icon";
          description = "Faulty";
        } else if (device.operationalStatus != "In Operation") {
          iconName = "red-vehicle-icon";
          description = "Not In Operation";
        } else if (device.connectionState != "Connected") {
          iconName = "grey-vehicle-icon";
          description = "Disconnected";
        } else {
          iconName = "green-vehicle-icon";
          description = "Healthy";
        }
        const point = new Atlas.Shape(
          new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
            id: device.deviceId,
            icon: iconName,
            description: description,
          })
        );

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = "#23036A";
    if (this.theme === "old") {
      clusterColor = "#3F51B5";
    }
    // Create a bubble layer for rendering clustered data points.
    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(
      dataSource,
      "cluster-bubble",
      {
        radius: 20,
        color: clusterColor,
        strokeWidth: 0,
        filter: ["has", "point_count"],
      }
    );

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, "icon-marker", {
      iconOptions: {
        image: ["get", "icon"],
        anchor: "center",
        ignorePlacement: true,
        allowOverlap: true,
        size: 1,
      },
      textOptions: {
        ignorePlacement: true,
        allowOverlap: true,
      },
      fadeDuration: 0,
      filter: ["!", ["has", "point_count"]],
    });

    this.map?.layers?.add([
      clusterBubbleLayer,
      new Atlas.layer.SymbolLayer(dataSource, "symbol-layer", {
        iconOptions: {
          image: "none",
        },
        textOptions: {
          textField: ["get", "point_count_abbreviated"],
          offset: [0, 0.4],
          color: "white",
        },
      }),
      symbolLayer,
    ]);

    const popup = new Atlas.Popup({
      pixelOffset: [0, -18],
      fillColor: "#172A3F",
      closeButton: false,
    });

    const map2 = this.map;
    this.map?.events?.add("mouseover", symbolLayer, function (e: any) {
      if (e.shapes && e.shapes.length > 0) {
        let content, coordinate;
        const properties = e.shapes[0].getProperties();
        content = popupTemplate
          .replace(/{id}/g, properties.id)
          .replace(/{description}/g, properties.description);
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          content,
          position: coordinate,
        });
        popup.open(map2);
      }
    });

    this.map?.events?.add("mouseleave", symbolLayer, function () {
      popup.close();
    });

    this.updateMapCenter();
  }

  updateMapCenter() {
    if (this.lng.length > 1) {
      const mapBounds = this.calculateBounds();
      this.map?.setCamera({
        bounds: mapBounds,
        padding: 125,
        duration: 200,
        type: "fly",
      });
    } else if (this.lng.length === 1) {
      this.map?.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: "fly",
      });
    }
  }

  calculateBounds() {
    const deviceWithTrackingInfo = this.rows.filter(
      (item) => item.latitude !== null
    );

    let north = deviceWithTrackingInfo[0]?.latitude;
    let south = deviceWithTrackingInfo[0]?.latitude;
    let east = deviceWithTrackingInfo[0]?.longitude;
    let west = deviceWithTrackingInfo[0]?.longitude;

    deviceWithTrackingInfo?.forEach((element) => {
      if (element.latitude > north) {
        north = element.latitude;
      }
      if (element.latitude < south) {
        south = element.latitude;
      }
      if (element.longitude > east) {
        east = element.longitude;
      }
      if (element.longitude < west) {
        west = element.longitude;
      }
    });

    return [west, south, east, north];
  }

  onResized(event) {
    this.map?.resize();
  }

  packageSelectedEvent(event) {
    this.selectedDeviceType = '';
    this.selectedVehicleType = '';
    this.createCampaignPayload["deviceType"] = "";
    this.createCampaignPayload["deviceTypeId"] = "";
    this.createCampaignPayload = {};
    this.createCampaignPayloadFilterCriteria = "";
    this.vehicles = [];
    this.vehicleIds = [];

    if (event != undefined) {
      this.selectedPackageDetails = event?.data;
      this.createCampaignData.packageData = event?.data;
      this.createCampaignPayload['pkgId'] = event.data?.pkgVersionId;
      this.createCampaignPayload['pkgTitle'] = event.data?.pkgDataRespDTO?.packageTitle;
      this.createCampaignPayload['pkgVersion'] = event.data?.version;
      this.createCampaignPayload['title'] = event.data?.pkgDataRespDTO?.campaignName;
      this.createCampaignPayload['activationTime'] = event.data?.activationTime;

      this.packageDataCount = [event].length;
      localStorage.setItem("selectedPackageVersionId", JSON.stringify(event));
      this.packageSelectedCheck = true;
      this.contentOptions.isDisabled = false;
      let vehicleObj = {
        vehicleType: event.data?.pkgDataRespDTO?.vehicleType,
        vehicleTypeId: event.data?.pkgDataRespDTO?.vehicleTypeId, deviceType: event.data?.pkgDataRespDTO?.deviceType,
        deviceTypeId: event.data?.pkgDataRespDTO?.deviceTypeId
      };
      this.afterSelectingVehicleType(vehicleObj);
    } else {
      this.packageSelectedCheck = false;
      this.packageDataCount = 0;
      localStorage.removeItem("selectedPackageVersionId");
      this.contentOptions.isDisabled = true;
    }
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getAllPackagesForAdmin()
  }

  afterPageSelectedCard(page: any) {
    this.CARD_CURR_PAGE = page;
    this.visibleData(this.CARD_CURR_PAGE);
  }

  resetPagination() {
    this.CARD_PAGES = Math.ceil(this.totalVehicles.length / this.CARD_PER_PAGE);
    this.CARD_CURR_PAGE = 1;
    this.visibleData();
  }

  visibleData(start = 0) {
    if (start == 0) {
      this.vehicles = [
        ...this.totalVehicles.slice(start, this.CARD_PER_PAGE),
      ]

      this.checkedVehicles = [
        ...this.totalCheckedVehicles.slice(start, this.CARD_PER_PAGE),
      ]

      return;
    }
    this.vehicles = [
      ...this.totalVehicles.slice(this.CARD_PER_PAGE * (start - 1), start * this.CARD_PER_PAGE),
    ]

    if (this.unselectVehicleOnPageClicked.length) {
      this.checkedVehicles = [
        ...this.unselectVehicleOnPageClicked.slice(this.CARD_PER_PAGE * (start - 1), start * this.CARD_PER_PAGE),
      ]
      return;
    }

    this.checkedVehicles = [
      ...this.totalCheckedVehicles.slice(this.CARD_PER_PAGE * (start - 1), start * this.CARD_PER_PAGE),
    ]
  }


  checkTabAfterValue(createDBtn) {
    this.contentOptions.createBtn = createDBtn.createBtn;
    if (this.showView === "map") {
      this.onMapClicked();
    }
  }


  snavClosed() {
    this.selectedFilteredVehicles = null;
    this.searchSelectedModel = null;
  }

  onToggleDevices(vehiclesWithChangedDevices) {
    // when in search mode
    if (this.selectedVehicleView) {
      this.selectedDevicesCount = 0;
      this.totalVehicles?.forEach((vehicle) => {
        if (vehicle.vin == vehiclesWithChangedDevices.vin) {
          this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
          vehicle.devices = vehiclesWithChangedDevices.devices;
          vehicle?.devices?.forEach(device => {
            if (device.isChecked) {
              this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
            }
          })
          if (JSON.stringify(this.vehicleHierarchy[vehicle.vehicleId]['devices']) == '{}') {
            vehicle.isChecked = false;
            this.totalVehicles?.forEach((vehicle) => {
              vehicle['toggled'] = false;
            })
            this.filterVehicle(vehicle, true);
          }
          else {
            vehicle.isChecked = true;
          }
          this.onCheckBoxClicked(this.totalVehicles, true);
        }
      })
      // this.updateSearchModel(this.searchModel);
      this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
      return;
    }
    // when not in search mode
    this.vehicles?.forEach((vehicle) => {
      if (vehicle.vin == vehiclesWithChangedDevices.vin) {
        this.vehicleHierarchy[vehicle.vehicleId]['devices'] = {}
        vehicle.devices = vehiclesWithChangedDevices.devices;
        vehicle.devices?.forEach(device => {
          if (device.isChecked) {
            this.vehicleHierarchy[vehicle.vehicleId]['devices'][device.deviceId] = device.serialNo;
          }
        })
        if (JSON.stringify(this.vehicleHierarchy[vehicle.vehicleId]['devices']) == '{}') {
          vehicle.isChecked = false;
          this.totalVehicles?.forEach((vehicle) => {
            vehicle['toggled'] = false;
          })
          this.filterVehicle(vehicle, true);

        }
        else {
          vehicle.isChecked = true;
        }
        this.onCheckBoxClicked(this.vehicles, true);
      }
    })

    this.getSelectedDeviceCount();
    this.createCampaignPayload["vehicleHierarchy"] = this.vehicleHierarchy;
  }

  getSelectedDeviceCount() {
    this.selectedDevicesCount = 0;
    this.totalCheckedVehicles?.forEach(vehicle => {
      vehicle?.devices?.forEach(device => {
        if (device.isChecked) {
          this.selectedDevicesCount++;
        }
      })
    })
  }



  onSortTriggerClicked(event:any){  
    this.sortCondition = this.transformSortingObject(event)
    this.getAllPackagesForAdmin()
  }
  
  onSearchTriggerClicked(event:any){  
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;  
    this.elPagination?.resetPage();
    this.getAllPackagesForAdmin()
  }

  transformSortingObject(source) {
  if(source?.direction !== null && source?.direction !== undefined && source?.direction !== ""){
    return [{
      direction: source.direction,
      field: source.active
  }];
  }else{
    return [];
  }
  
}

transformSearchPayload(source) {
  let transformed = {};
  let skipSearch = ["campaignType","contentType","otaCampaignType","priority"]
  Object.keys(source).forEach(key => {
    if(skipSearch.indexOf(key) === -1){
      if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
        transformed[key] = { field: key, value: source[key] };  
      }
    }
  });
  return transformed;
}

}
