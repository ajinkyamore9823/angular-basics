import { Component, Input, OnInit, OnChanges, SimpleChanges, Output, EventEmitter, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, Page, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { DeviceGroupDTO } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { PaginationComponent } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from '../../../components/confirmation-popup/confirmation-popup.component';
import { style } from '@angular/animations';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
// import { ScrollabelTabsComponent } from '';


declare let FullscreenControl;

const ELEMENT_DATA: any[] = [];

@Component({
  selector: 'lib-new-device-group-screen',
  templateUrl: './new-device-group-screen.component.html',
  styleUrls: ['./new-device-group-screen.component.scss'],
})
export class NewDeviceGroupScreenComponent implements OnInit, OnDestroy {
  // @Input() public options: string[] | object[];

  NEW_GROUP = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NEW_GROUP';
  CANCEL = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CANCEL';
  DEVICE_DETAILS = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS';
  SELECT_DEVICES = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES';
  FILL_MISSING_DETAILS = 'COMMON.FILL_MISSING_DETAILS';
  FILL_INFO_FOR = 'COMMON.FILL_INFO_FOR';
  FORM_VALIDATION_FAILED = 'COMMON.FORM_VALIDATION_FAILED';
  ENTER_VALID_DATA = 'COMMON.ENTER_VALID_DATA';
  NO_DEVICES_SELECTED = 'COMMON.NO_DEVICES_SELECTED';
  SELECT_DEVICES_MESSAGE = 'COMMON.SELECT_DEVICES_MESSAGE';
  SELECT_DEVICE_TYPE_ERROR = 'COMMON.SELECT_DEVICE_TYPE_ERROR';
  SELECT_DEVICE_TYPE_MESSAGE = 'COMMON.SELECT_DEVICE_TYPE_MESSAGE';
  DEVICE_GROUP_NAME_ERROR = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_NAME_ERROR';
  DEVICE_GROUP_DESCRIPTION_ERROR = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_DESCRIPTION_ERROR';
  DEVICE_GROUP_CREATED_TITLE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATED_TITLE';
  DEVICE_GROUP_CREATED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATED_MESSAGE';
  DEVICE_GROUP_CREATION_FAILED_TITLE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATION_FAILED_TITLE';
  DEVICE_GROUP_CREATION_FAILED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATION_FAILED_MESSAGE';
  ACCESS_DENIED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.ACCESS_DENIED';
  ACCESS_DENIED_MESSAGE = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.ACCESS_DENIED_MESSAGE';
  CREATE_NEW_GROUP = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CREATE_NEW_GROUP'
  DEVICE_GROUP_CREATED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATED'
  NEW_GROUP_CREATED_SUCCESS = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NEW_GROUP_CREATED_SUCCESS'
  FAILED_CREATE_DEVICE_GROUP = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.FAILED_CREATE_DEVICE_GROUP'
  DEVICE_CREATION_FAILED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_CREATION_FAILED'


  isHierarchyDisabled = true;
  isDevicePosition = true;
  shouldRun = true;
  deviceTypeLabel = "COMMON.SELECT_DEVICE_TYPE";
  connectionLabel = "COMMON.SELECT_CONNECTION_STATE";
  faultLabel = "Select Fault Tyoe";
  operationalLabel = "Select Select Operational State";
  conectionStatuses = [
    {
      status: 'COMMON.ANY_STATUS'
    },
    {
      status: "COMMON.CONNECTED"
    },
    {
      status: "COMMON.DISCONNECTED"
    }
  ];
  operationalStatuses = [
    {
      status: 'COMMON.ANY_STATUS'
    },
    {
      status: 'COMMON.IN_OPERATION'
    },
    {
      status: 'COMMON.NOT_IN_OPERATION'
    }
  ]
  faults = [
    {
      type: 'None'
    },
    {
      type: 'Degraded'
    },
    {
      type: 'Out of Service'
    }
  ];
  faultsList: any = [];
  faultSelectionArr = [
    {
      type: 'COMMON.ANY_FAULT'
    },
    {
      type: 'COMMON.SELECT_FAULT_CODE'
    },
    {
      type: 'COMMON.NO_FAULTS'
    },
    {
      type: 'COMMON.UNFILTERED'
    }
  ];

  faultSelectionType = 'COMMON.UNFILTERED';
  agencies = []
  selectedAgency: any;
  selectedOperator: any
  operators = []
  busIds = []
  selectedBusId: any;
  facilities = []
  selectedFacility: any;
  sortOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS',
      value: 'operationalStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS',
      value: 'faultStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME',
      value: 'agencyName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME',
      value: 'facilityName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID',
      value: 'vehicleId'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION',
      value: 'position'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'title'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'title'
    }
  ];
  sortOptionsForBusValidator = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS',
      value: 'operationalStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS',
      value: 'faultStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME',
      value: 'agencyName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME',
      value: 'facilityName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID',
      value: 'vehicleId'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION',
      value: 'position'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'title'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'title'
    }
  ];

  sortOptionsForTVM = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS',
      value: 'operationalStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS',
      value: 'faultStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME',
      value: 'agencyName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_NAME',
      value: 'stationName'
    },
    {
      key: 'COMMON.SORT_BY_SUBSTATION_NAME',
      value: 'substationName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION',
      value: 'stationDevicePosiition'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'title'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'title'
    }
  ];

  sortOptionsForGATE = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS',
      value: 'operationalStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS',
      value: 'faultStatus'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME',
      value: 'agencyName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME',
      value: 'operatorName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_NAME',
      value: 'stationName'
    },
    {
      key: 'COMMON.SORT_BY_SUBSTATION_NAME',
      value: 'substationName'
    },
    {
      key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION',
      value: 'stationDevicePosiition'
    },
    {
      key: 'COMMON.SORT_BY_GATE_ARRAY',
      value: 'arrayName'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
      value: 'title'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
      value: 'title'
    }
  ];
  // showMenu = false;
  selectOptions = [
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION'
    },
    {
      key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION'
    }
  ];
  dataViewOptions = [
    {
      key: 'COMMON.OPERATIONAL_STATUS'
    },
    {
      key: 'COMMON.FAULT_STATUS'
    }
  ];
  sortType = [];
  busPositions = [];
  devicePositions = [];

  @ViewChild('dgnDeviceType') elDeviceType: any;
  @ViewChild('dgnConnectionState') elConnectionState: any
  @ViewChild('dgnFaultSelection') elFaultSelection: any
  @ViewChild('dgnOperationalState') elOperationalState: any
  @ViewChild('ndgFPg') elPagination: any
  // @ViewChild('dgn-connectionState') elDeviceType: ElementRef

  @ViewChild('menu') menu;
  @Input() public showMenu = false;
  selectedBusIds = [];
  currentSelectedFilter = '';
  hierarchyOrder = ['agency', 'operator', 'facility', 'vehicleId', 'devicePosition'];
  devicesFound = 0;
  showView = 'grid';
  selectCols = [
    {
      name: 'COMMON.OPERATIONAL_STATUS',
      value: 'operationalStatus',
      selected: true
    },
    {
      name: 'COMMON.FAULT_CODES',
      value: 'activeFaults',
      selected: true
    },
    {
      name: 'COMMON.AGENCY_NAME',
      value: 'agencyName'
    },
    {
      name: 'COMMON.OPERATIOR_NAME',
      value: 'operatorName'
    },
    {
      name: 'COMMON.FACILITY_NAME',
      value: 'facilityName'
    },
    {
      name: 'COMMON.BUS_ID',
      value: 'vehicleId'
    },
    {
      name: 'COMMON.DEVICE_POSITION',
      value: 'position'
    },
    {
      name: 'COMMON.STATION_NAME',
      value: 'stationName'
    },
    {
      name: 'COMMON.SUB_STATION_NAME',
      value: 'subStationName'
    },
    {
      name: 'COMMON.STATION_DEVICE_POSITION',
      value: 'stationDevicePosition'
    },
    {
      name: 'COMMON.GATE_ARRAY_NAME',
      value: 'arrayName'
    }
  ];
  cols = [];
  selectedTableColumn: any = "2 : Values Selected";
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

  constructor(
    public intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    public deviceController: DeviceControllerService,
    public deviceGroupController: DeviceGroupControllerService,
    private deviceTypeControllerService: DeviceTypeControllerService,
    public dialog: MatDialog,
    public translateService : TranslateService
  ) {
    this.cols = ['operationalStatus', 'activeFaults'];
  }

  isDisabled: boolean = true;
  createDBtn = ''
  contentOptions = {
    createBtn: this.createDBtn,
    cancleBtn: this.CANCEL,
    tab: [this.NEW_GROUP],
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    isDisabled: this.isDisabled,
    permissions:[UserAuthority.DEVICE.CREATE_DEVICE_GROUP,UserAuthority.DEVICE.CREATE_DEVICE_GROUP],
  };

  newDeviceForm: FormGroup;

  searchModel: string;
  searchSelectedModel: string;

  filteredContents = null;
  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue: any;
  deviceTypeOptions: object[] = [];
  deviceType: any = false;
  missedFields = [];
  hardwareComponentsOptions: object[] = [];
  harwareComponent: any = false;
  harwarePosition: any = false;
  isDeviceDetailsVisited: boolean = false;
  isSelectedDeviceVisited: boolean = false;
  mapEnabled = false;
  showTable = false;

  selectedConnectionStatus = 'COMMON.ANY_STATUS';
  selectedFaultsStatus: any;
  selectedOperationalStatus = 'COMMON.ANY_STATUS';

  displayedColumns: string[] = ['deviceId', 'logicalDeviceId', 'serialNo', 'connectionState', 'faultStatus', 'operationalStatus'];
  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
  selection = new SelectionModel<any>(true, []);
  selectedCustomer;
  allComplete = false;
  remainingText = 500;
  value = '';

  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  drawingManager: AtlasDrawingTools.drawing.DrawingManager;
  lng: any = [];
  lat: any = [];
  deviceTypes: any = [];
  devices: any = [];
  devicesForFilter: any = [];

  filterCriteria = {
    $and: [
      {
        vehicle_mfr_name: {
          $in: ['Ducati']
        }
      },
      {
        location: {
          long: 0,
          lat: 0,
          radius: 0
        }
      }
    ]
  };
  selectedDeviceOption: string;
  selectedDeviceType: string;
  filterCriteriaForDevices = {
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
    selectedArrayPosition: ""
  };

  theme: any;
  isLoading = false;
  page = new Page();
  rows = [];

  saveData = {
    create: true,
    deviceGroupName: "",
    deviceDescription: "",
    deviceCount: 0
  }
  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 18;
  PAGES = 0;
  CURRENT_PAGE = 0;
  tabs = [this.DEVICE_DETAILS, this.SELECT_DEVICES];
  activeTab = this.DEVICE_DETAILS;
  deviceSelectCheck: boolean = false;
  @Input() selectedIndex: any;
  filteredSelectedDevices: any;
  selectedDevicesView: any;
  selectedDevicesForFilter: any = [];
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  createNewGroup() {

  }

  cancleClicked() {
    this.router.navigateByUrl('/screens/device-mgmt/view-device-group');
  }

  changeView(view: string) {
    this.showView = view;
  }

  updateAllComplete() {
    this.allComplete = this.dataSource.data != null && this.dataSource.data.every(t => t.completed);
  }

  someComplete(): boolean {
    if (this.dataSource.data == null) {
      return false;
    }
    return this.dataSource.data.filter(t => t.completed).length > 0 && !this.allComplete;
  }

  setAll(completed: boolean) {
    this.allComplete = completed;
    if (this.dataSource.data == null) {
      return;
    }
    this.dataSource.data.forEach(t => (t.completed = completed));
  }

  checkPageValidation() {
    if (this.newDeviceForm.valid && this.selectedDevices.length > 0) {
      this.isDisabled = false;
    }
    else {
      this.isDisabled = true;
    }
    this.contentOptions.isDisabled = this.isDisabled;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.getDeviceTypes();
    this.getActiveFaults();
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((resp: any) => {
          this.deviceTypeOptions = resp.content;
        });
      }
    });
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^([-. &_a-zA-Z0-9])+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      deviceGroupDescription: new FormControl(null,
        [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
    });
    this.intercom.setSelectedModule('device-mgmt');
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');

    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
  }

  getformControls() {
    return this.newDeviceForm.controls;
  }

  checkTabAfterValue(createDBtn) {
    this.contentOptions.createBtn = createDBtn.createBtn
    this.contentOptions.isDisabled = createDBtn.isDisabled
    console.log('tabsss', this.contentOptions);
  }
  saveDevice() {
    let updated_fill_missing_details;
    let updated_fill_info_for;
    let updated_form_validation_failed;
    let updated_enter_valid_data;
    let updated_no_device_selected;
    let updated_select_devices_message   
    updated_fill_missing_details = this.translateService.instant(this.FILL_MISSING_DETAILS);
    updated_fill_info_for = this.translateService.instant(this.FILL_INFO_FOR);
    updated_form_validation_failed = this.translateService.instant(this.FORM_VALIDATION_FAILED);
    updated_enter_valid_data = this.translateService.instant(this.ENTER_VALID_DATA);
    updated_no_device_selected = this.translateService.instant(this.NO_DEVICES_SELECTED);
    updated_select_devices_message = this.translateService.instant(this.SELECT_DEVICES_MESSAGE);
    const updated_device_group_name = this.translateService.instant(this.DEVICE_GROUP_NAME_ERROR);
    const updated_device_group_description = this.translateService.instant(this.DEVICE_GROUP_DESCRIPTION_ERROR);
    const updated_device_group_created = this.translateService.instant(this.DEVICE_GROUP_CREATED);
    const updated_new_group_created_success = this.translateService.instant(this.NEW_GROUP_CREATED_SUCCESS);
    const updated_failed_create_device_group = this.translateService.instant(this.FAILED_CREATE_DEVICE_GROUP);
    const updated_device_creation_failed = this.translateService.instant(this.DEVICE_CREATION_FAILED);



    if (this.activeTab === this.DEVICE_DETAILS) {
      this.saveData.deviceDescription = this.getformControls().deviceGroupDescription.value;
      this.saveData.deviceGroupName = this.getformControls().deviceTypeName.value;
      if (!this.validate()) {
        console.log(this.newDeviceForm.hasError);
        let errorField1 = updated_device_group_name
        let errorField2 = updated_device_group_description
        let errText = ""
        this.missedFields.forEach(el => {
          if (el === "deviceGroupDescription") {
            errText += " " + errorField2
          }
          if (el === "deviceTypeName") {
            errText += " " + errorField1
          }
        });

        this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for} ${errText} `, TOASTER_TYPES.ERROR);
        return;
      }
      if (this.newDeviceForm.invalid) {
        this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
        return;
      }
      this.contentOptions.createBtn = this.CREATE_NEW_GROUP;
      this.child.selectTab(1);
      this.forBtnValue.changeTab();
      this.checkPageValidation();
    }
    else {
      this.saveData.deviceCount = this.selectedDevices.length;
      this.saveData.deviceDescription = this.getformControls().deviceGroupDescription.value;
      this.saveData.deviceGroupName = this.getformControls().deviceTypeName.value;
      const dialogRef = this.dialog.open(ConfirmationPopupComponent, {
        data: this.saveData
      });
      dialogRef.afterClosed().subscribe(d => {
        if (!d) {
          return false;
        }
        console.log("popup closed")

        if (!this.validate()) {
          // console.log(this.newDeviceForm.hasError);
          let errorField1 = updated_device_group_name
          let errorField2 = updated_device_group_description
          let errText = ""
          this.missedFields.forEach(el => {
            if (el === "deviceGroupDescription") {
              errText += " " + errorField2
            }
            if (el === "deviceTypeName") {
              errText += " " + errorField1
            }
          });

          this.intercom.showToaster(updated_fill_missing_details, `${updated_fill_info_for} ${errText} `, TOASTER_TYPES.ERROR);
          return;
        }
        if (this.newDeviceForm.invalid) {
          this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
          return;
        }
        if (!this.selectedDevices.length) {
          this.intercom.showToaster(updated_no_device_selected, updated_select_devices_message, TOASTER_TYPES.ERROR);
          return;
        }

        console.log('in save device', this.getformControls);
        if (this.getformControls()) {
          let params: DeviceGroupDTO | any;
          const deviceIds = this.selectedDevices.map(device => device.deviceId);
          params = {
            customerId: this.selectedCustomer.customerId,
            description: this.getformControls().deviceGroupDescription.value,
            deviceTypeId: parseInt(this.deviceType.deviceTypeId, 0),
            deviceIds: [...deviceIds],
            groupName: this.getformControls().deviceTypeName.value,
            searchCriteria: {
              // hardwareId: this.harwareComponent.hardwareId,
              // hardwarePosition: this.harwarePosition.hardwarePosition,
              customerId: this.selectedCustomer.customerId,
              deviceTypeId: this.deviceType.deviceTypeId
            }
          };
          console.log("devices in save", this.devicesForFilter, params, this.deviceType)

          this.deviceGroupController.createDeviceGroupUsingPOST(params).subscribe((resp) => {
            console.log('RES: ', resp);
            this.intercom.setPersist('selectedDeviceGroup', resp);
            this.intercom.setPersist('selectedDevice', resp);
            // this.intercom.selectedDeviceGroup.next(resp);
            this.intercom.publish('selectedDeviceGroup', resp);

            this.intercom.showToaster(updated_device_group_created, updated_new_group_created_success, TOASTER_TYPES.SUCCESS);
            this.onCancel();
          }, (err) => {
            let title = this.translateService.instant(this.FAILED_CREATE_DEVICE_GROUP);
            let desc = this.translateService.instant(this.DEVICE_CREATION_FAILED);
            if (err?.error.detail) {
              desc = desc + `: "${err?.error?.detail}"`
            } else {
              desc = desc + `: "${err?.error?.message}"`
            }
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
              desc = this.translateService.instant(this.ACCESS_DENIED_MESSAGE);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
        }
      });
    }
  }


  validate() {
    this.missedFields = [];
    this.newDeviceForm.markAllAsTouched();
    if (this.getVal('deviceTypeName').length === 0 || this.getVal('deviceGroupDescription').length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.newDeviceForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }


  onMapClicked() {
    console.log(this.mapEnabled);
    this.mapEnabled = !this.mapEnabled;
    setTimeout(() => {
      this.loadMap();
    }, 500);
  }

  // updateSearchModel($event: string) {
  //   const text = $event.toLowerCase();
  //   if (text) {
  //     this.filteredContents = ELEMENT_DATA.filter(user => {
  //       let isMatched = false;
  //       Object.keys(ELEMENT_DATA[0]).forEach(fdk => {
  //         if ((user[fdk] || '').toLowerCase().includes(text)) {
  //           isMatched = true;
  //         }
  //       });
  //       return isMatched;
  //     });
  //   } else {
  //     this.filteredContents = null;
  //   }
  // }
  filteredDevices: any;

  ngAfterViewInit() {
    console.log(this.elPagination); // should be initialized
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      let filterData = this.devicesForFilter.filter((x: any) => {
        if (x.serialNo.toLowerCase().includes(text)) {
          return x;
        }
      });
      this.devices = PaginationComponent.processPages(filterData, 0, this.PER_PAGE)
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
      console.log('filtered devices on search text', this.devices, this.filteredDevices);
      this.devicesFound = filterData.length;
    } else {
      this.devices = PaginationComponent.processPages(this.devicesForFilter, 0, this.PER_PAGE)
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      if (this.elPagination) {
        this.elPagination.resetPage();
      }
      this.devicesFound = this.devicesForFilter.length;
      //this.filteredDevices = this.devicesForFilter;
    }
  }


  updateSelectedSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedDevicesView = this.selectedDevicesForFilter.filter((x: any) => {
        if (x.serialNo.toLowerCase().includes(text)) {
          return x;
        }
      });
    } else {
      this.selectedDevicesView = this.selectedDevices;
    }
  }

  selectHandler(row: any) {
    this.selection.toggle(row);
  }


  afterColSelect(event) {
    this.cols = [...event.split(',')];
  }

  afterSelectingConnection(event) {
    this.selectedConnectionStatus = event.status;
    this.currentSelectedFilter = 'connection';
    const updatedEventStatus = this.translateService.instant(event.status);
    let connectedStatus = this.translateService.instant('COMMON.CONNECTED');
    if (event.status === 'COMMON.DISCONNECTED') {
      this.filterCriteriaForDevices.selectedConnectionStatus = 'Offline';
    } else if (connectedStatus === updatedEventStatus) {
      this.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';
    }
    else {
      this.filterCriteriaForDevices.selectedConnectionStatus = event.status;
    }
    this.searchDevices();
  }
  afterSelectingSortParams(event) {
    let previousSortKey = []
    previousSortKey = [...this.sortType]
    this.sortType = [];
    const isSortViewClicked = true;
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS') {
      this.sortType.push('operational_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS') {
      this.sortType.push('fault_status:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING') {
      this.sortType.push('title:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      this.sortType.push('title:desc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME') {
      this.sortType.push('agency_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME') {
      this.sortType.push('operator_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME') {
      this.sortType.push('facility_name:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID') {
      this.sortType.push('vehicle_id:asc');
    } else if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION') {
      this.sortType.push('position:asc');
    } else if (event.key === 'COMMON.SORT_BY_STATION_NAME') {
      this.sortType.push('station_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_SUBSTATION_NAME') {
      this.sortType.push('sub_station_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_STATION_DEVICE_POSITION') {
      this.sortType.push('position_name:asc');
    } else if (event.key === 'COMMON.SORT_BY_GATE_ARRAY') {
      this.sortType.push('array_name:asc');
    }
    if (this.sortType.length > 0 && previousSortKey[0] === this.sortType[0]) {
      this.sortType[0] = this.sortType[0].replace(":asc", ":desc");
    }
    this.searchDevices(isSortViewClicked);
  }
  afterSortTypeSelected(event) {
    if (event.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING') {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] < b[event.value]) ? 1 : -1);
    } else if (['operationalStatus', 'faultStatus', 'title'].includes(event.value)) {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a[event.value] > b[event.value]) ? 1 : -1);
    } else {
      this.selectedDevicesView = this.selectedDevicesView.sort((a, b) => (a.hierarchy[event.value] > b.hierarchy[event.value]) ? 1 : -1);
    }
  }
  afterFaultSelection(event) {
    this.currentSelectedFilter = 'fault';
    this.faultSelectionType = event.type;
    if (this.faultSelectionType === "COMMON.SELECT_FAULT_CODE") {
      this.getActiveFaults();
    } else {
      this.filterCriteriaForDevices.selectedFaultsStatus = event.type;
      this.searchDevices()
    }
  }
  afterSelectingFaults(event) {
    this.currentSelectedFilter = 'fault';
    if (event) {
      this.filterCriteriaForDevices.selectedFaultsStatus = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedFaultsStatus = "";
    }
    this.searchDevices();
  }
  afterSelectingDataView(event) {
  }
  afterSelectingOperationalStatus(event) {
    // event.status = event.status.replace("COMMON.NOT_IN_OPERATION", "Not in operation");
    // this.filterCriteriaForDevices.selectedOperationalStatus = event.status;
    // this.selectedOperationalStatus = event.status;
    this.currentSelectedFilter = 'operation';

    let updatedStatus = this.translateService.instant(event.status);
    let notInOperation = this.translateService.instant('COMMON.NOT_IN_OPERATION');
    let InOperation = this.translateService.instant('COMMON.IN_OPERATION');
    let anyStatus = this.translateService.instant('COMMON.ANY_STATUS');
    if (updatedStatus === notInOperation) {
      updatedStatus = 'Not in operation';
    } else if (updatedStatus === InOperation) {
      updatedStatus = 'In Operation';
    } else if (updatedStatus === anyStatus) {
      updatedStatus = 'Any Status';
    }
    this.filterCriteriaForDevices.selectedOperationalStatus = updatedStatus;
    this.selectedOperationalStatus = updatedStatus;
    this.searchDevices();
  }

  afterSelectingHardwareComponent(label) {
    this.harwareComponent = label;
  }

  afterSelectingHardwarePosition(label) {
    this.harwarePosition = label;
  }

  onGoClicked() {
    this.showTable = true;
    this.onFilter();
    // if (this.mapEnabled == true) {

    //   let filter_criteria = { $and: [{ device_type_id: this.deviceType.deviceTypeId }, { location: { ...this.filterCriteria.$and[1].location } }] };

    //   this.deviceGroupController.searchDevicesByFiterCriteriaUsingPOST({ filterCriteria: JSON.stringify(filter_criteria) }).subscribe(resp => {
    //     this.dataSource = new MatTableDataSource<any>(resp);
    //     this.getDevicessByGeofence();
    //   });
    // } else {

    //   //console.log("selectedCustomer 123",this.selectedCustomer)
    //   const hardwareId = this.harwareComponent.hardwareId;
    //   const hardwarePosition = this.harwarePosition.hardwarePosition;
    //   this.deviceController.getDeviceDetailsBySearchCriteriaUsingPOST({
    //      customerId: this.selectedCustomer.customerId,
    //     //customerId : 2,
    //     deviceTypeId: this.deviceType.deviceTypeId,
    //     ...{ hardwareId },
    //     ...{ hardwarePosition }
    //   }).subscribe(d => {
    //     this.dataSource = new MatTableDataSource<any>(d.content);
    //     console.log('D: ', d, ELEMENT_DATA);
    //   });
    // }

  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  onCancel() {
    this.router.navigateByUrl('/screens/device-mgmt/view-device-group');
  }

  loadMap() {
    this.map = new Atlas.Map('geoFenceMap', {
      center: [-100.000000, 41.500000],
      zoom: 2,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      // style: 'grayscale_light',
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });

    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight,
        style: 'dark'
      });

      this.map.controls.add(new FullscreenControl({
        style: 'dark'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });

      // Create an instance of the drawing manager and set drawing mode.
      this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(this.map, {
        toolbar: new AtlasDrawingTools.control.DrawingToolbar({
          position: 'top-right',
          style: 'dark',
          // buttons: ['draw-circle']
          buttons: ['draw-circle', 'edit-geometry', 'erase-geometry']
        })
      });

      this.getDevicessByGeofence();
      this.map.events.add('drawingmodechanged', this.drawingManager, (e: any) => {
        if (e === "draw-circle") {
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingerased', this.drawingManager, (e: any) => {
        if (e === "erase-geometry") {
          this.drawingManager.getSource().clear();
        }
      });
      this.map.events.add('drawingcomplete', this.drawingManager, (e: any) => {
        this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      });
    });
  }

  getDevicessByGeofence() {
    this.onClear();
    // Remove custom map layers if exists
    this.removeMapLayers();
    this.isLoading = true;
    console.log(this.filterCriteria);
    // this.vehicleListSubscription = this.vehicleCampaignResourceService.
    //   viewApplicableVehiclesUsingPOST({ filter_criteria: JSON.stringify(this.filterCriteria) },
    //     this.page.page, this.page.size, null, 'response')
    //   .subscribe((response) => {
    //     const responseData = response.body;
    //     if (responseData && (responseData.length > 0)) {
    //       // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
    //       if (response.headers.get('X-Total-Count')) {
    //         this.page.totalElements = +response.headers.get('X-Total-Count');
    //       } else {
    //         this.page.totalElements = 50; // fallback count
    //       }
    //       this.rows = responseData;
    //       this.addMarker();
    //     } else {
    //       this.rows = [];
    //     }
    //     this.isLoading = false;
    //   }, (error) => {
    //     this.rows = [];
    //     //this.errorHandlingService.errorHandling(error.status, '', 'No vehicles found');
    //     this.isLoading = false;
    //   });

    const responseData = [...this.devicesForFilter];
    const response = {};
    if (responseData && (responseData.length > 0)) {
      // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
      // if (response != null && response.headers.get('X-Total-Count')) {
      //   this.page.totalElements = +response.headers.get('X-Total-Count');
      // } else {
      this.page.totalElements = 50; // fallback count
      // }
      this.rows = responseData;
      this.addMarker();
    } else {
      this.rows = [];
    }
  }

  addMarker() {
    this.lng = [];
    this.lat = [];

    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);

    this.rows.forEach(device => {
      if (device.latitude !== null && device.longitude !== null) {
        const longitude = device.longitude;
        const latitude = device.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = '';
        let description = '';
        // if(f>no>nc>healty)
        if (device.faultStatus != 'None') {
          iconName = 'orange-vehicle-icon';
          description = 'Faulty';
        } else if (device.operationalStatus != 'COMMON.IN_OPERATION') {
          iconName = 'red-vehicle-icon';
          description = 'COMMON.NOT_IN_OPERATION';
        } else if (device.connectionState != 'COMMON.CONNECTED') {
          iconName = 'grey-vehicle-icon';
          description = 'COMMON.DISCONNECTED';
        } else {
          iconName = 'green-vehicle-icon';
          description = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName
        }));

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }
    // Create a bubble layer for rendering clustered data points.
    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
      radius: 20,
      color: clusterColor,
      strokeWidth: 0,
      filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
    });

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
      iconOptions: {
        image: ['get', 'icon'],
        // rotation: vehicle.heading,
        anchor: 'center',
        ignorePlacement: true,
        // For smoother animation, allow symbol to overlap all other symbols on the map.
        allowOverlap: true,
        size: 1
      }, textOptions: {
        // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
        ignorePlacement: true,

        // For smoother animation, allow text to overlap all other symbols on the map.
        allowOverlap: true
      },
      fadeDuration: 0,
      filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
    });

    // Add a layer for rendering point data as symbols.
    this.map.layers.add([
      clusterBubbleLayer,
      // Create a symbol layer to render the count of locations in a cluster.
      new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
        iconOptions: {
          image: 'none' // Hide the icon image.
        },
        textOptions: {
          textField: ['get', 'point_count_abbreviated'],
          offset: [0, 0.4],
          color: 'white'
        }
      }),
      symbolLayer
    ]);

    this.updateMapCenter();
  }

  removeMapLayers() {
    if (this.map.layers.getLayerById('icon-marker')) {
      this.map.layers.remove('icon-marker');
    }
    if (this.map.layers.getLayerById('symbol-layer')) {
      this.map.layers.remove('symbol-layer');
    }
    if (this.map.layers.getLayerById('cluster-bubble')) {
      this.map.layers.remove('cluster-bubble');
    }
  }

  updateMapCenter() {
    if (this.lng.length > 1) {
      const mapBounds = this.calculateBounds();
      this.map.setCamera({
        bounds: mapBounds,
        padding: 125,
        duration: 200,
        type: 'fly'
      });
    } else if (this.lng.length === 1) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }

  calculateBounds() {
    const deviceWithTrackingInfo = this.rows.filter(item => item.latitude !== null);

    let north = deviceWithTrackingInfo[0].latitude;
    let south = deviceWithTrackingInfo[0].latitude;
    let east = deviceWithTrackingInfo[0].longitude;
    let west = deviceWithTrackingInfo[0].longitude;

    deviceWithTrackingInfo.forEach(element => {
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

  // onFilter() {
  //   const source = this.drawingManager.getSource().toJson();
  //   console.log(source.features);
  //   if (source.features.length > 0) {
  //     const data = source.features[source.features.length - 1];
  //     console.log(data);

  //     if (data.geometry.coordinates) {
  //       this.filterCriteria.$and[1].location.lat = Number(data.geometry.coordinates[1]);
  //       this.filterCriteria.$and[1].location.long = Number(data.geometry.coordinates[0]);
  //     }
  //     if (data.properties.radius) {
  //       this.filterCriteria.$and[1].location.radius = data.properties.radius;
  //     }
  //     console.log(this.filterCriteria);
  //     // this.getVehiclesByGeofence();
  //   } else {
  //     // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
  //   }
  // }

  onFilter() {
    const source = this.drawingManager.getSource().toJson();
    console.log("on filter", source.features);
    if (source.features.length > 0) {
      const data = source.features[source.features.length - 1];
      console.log(data);

      if (data.geometry.coordinates) {
        this.filterCriteriaForDevices.location['lat'] = Number(data.geometry.coordinates[1]);
        this.filterCriteriaForDevices.location['long'] = Number(data.geometry.coordinates[0]);
      }
      if (data.properties.radius) {
        this.filterCriteriaForDevices.location['radius'] = data.properties.radius;
      }
      console.log(this.filterCriteria);
      // this.getVehiclesByGeofence();
      this.searchDevices();
    } else {
      // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
    }
  }

  valueChange(value) {
    this.remainingText = 500 - value.length;
  }

  onClear(isIdle?: boolean) {
    // code to clear drawn shapes
    if (this.drawingManager) {
      // if (isIdle) {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      // } else {
      //   this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
      // }
      this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      this.drawingManager.getSource().clear();
    }
  }

  onResized(event) {
    this.map.resize();
  }

  selectedTab(tab) {
    this.activeTab = tab;
    if (this.activeTab == this.SELECT_DEVICES) {
      setTimeout(() => {
        this.checkPageValidation();
      }, 500);
    }
  }


  getDeviceTypes() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((x: any) => {
          this.deviceTypes = x.content;
          console.log("deviceTypes", this.deviceTypes);
        });
      }
    });
  }


  getActiveFaults() {
    this.deviceController.getActiveFaultsUsingGET().subscribe((x: any) => {
      //this.faultsList = x.content;
      // setTimeout(()=>{
      //   this.faultsList = [
      //     {
      //         "description": "AAAAAAA",
      //         "reasonCode": "9999"
      //     },
      //     {
      //         "description": "BBBBBBB",
      //         "reasonCode": "8888"
      //     }
      // ]
      // }, 60000)
    })
  }

  clickedRadioButton(val, type) {
    if (type === 'selectedConnectionStatus' && val === this.filterCriteriaForDevices.selectedConnectionStatus) {
      this.filterCriteriaForDevices.selectedConnectionStatus = "";
      this.selectedConnectionStatus = undefined;
      console.log("selectedConnectionStatus clicked", this.filterCriteriaForDevices.selectedConnectionStatus)

    }
    if (type === 'selectedFaultsStatus' && val === this.filterCriteriaForDevices.selectedFaultsStatus) {
      this.filterCriteriaForDevices.selectedFaultsStatus = "";
      this.selectedFaultsStatus = undefined;
      console.log("selectedFaultsStatus clicked", this.filterCriteriaForDevices.selectedFaultsStatus)

    }
    if (type === 'selectedOperationalStatus' && val === this.filterCriteriaForDevices.selectedOperationalStatus) {
      this.filterCriteriaForDevices.selectedOperationalStatus = "";
      this.selectedOperationalStatus = undefined;
      console.log("selectedOperationalStatus clicked", this.filterCriteriaForDevices.selectedOperationalStatus)

    }
    this.searchDevices();

  }

  changeRadioButton(val, type) {
    if (type === 'selectedConnectionStatus') {
      console.log("selectedConnectionStatus changed", val)
      if (val === "COMMON.DISCONNECTED") {
        this.filterCriteriaForDevices.selectedConnectionStatus = 'Offline';
      } else {
        this.filterCriteriaForDevices.selectedConnectionStatus = val;
      }
    }
    if (type === 'selectedFaultsStatus') {
      console.log("selectedFaultsStatus changed", val)
      this.filterCriteriaForDevices.selectedFaultsStatus = val;

    }
    if (type === 'selectedOperationalStatus') {
      console.log("selectedOperationalStatus changed", val)
      this.filterCriteriaForDevices.selectedOperationalStatus = val;

    }
    this.searchDevices();

  }


  locationQueryGen(loc) {
    let qeuryArr = []
    if (loc.long != null) {
      qeuryArr.push(`\"long\":${loc.long}`)
    }
    if (loc.lat != null) {
      qeuryArr.push(`\"lat\":${loc.lat}`)
    }
    if (loc.radius != null) {
      qeuryArr.push(`\"radius\":${loc.radius}`)
    }
    return `{\"location\":{${qeuryArr.join(',')}}}`

  }
  objectExists(key, value, arr) {
    return arr.some(function (el) {
      return el[key] === value;
    });
  }

  afterSelectingAgency(event) {
    this.currentSelectedFilter = 'agency';
    if (event) {
      this.filterCriteriaForDevices.selectedAgencies = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedAgencies = "";
    }
    this.searchDevices();
  }
  afterSelectingOperator(event) {
    this.currentSelectedFilter = 'operator';
    if (event) {
      this.filterCriteriaForDevices.selectedOperators = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedOperators = "";
    }
    this.searchDevices();
  }
  afterSelectingFacility(event) {
    this.currentSelectedFilter = 'facility';
    if (event) {
      this.filterCriteriaForDevices.selectedFacilities = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedFacilities = "";
    }
    this.searchDevices();
  }
  afterSelectingStation(event) {
    this.currentSelectedFilter = 'station';
    if (event) {
      this.filterCriteriaForDevices.selectedStations = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedStations = "";
    }
    this.searchDevices();
  }
  afterSelectingSubStation(event) {
    this.currentSelectedFilter = 'subStation';
    if (event) {
      this.filterCriteriaForDevices.selectedSubStations = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedSubStations = "";
    }
    this.searchDevices();
  }
  afterSelectingStDevicePositions(event) {
    this.currentSelectedFilter = 'stationDevicePosition';
    if (event) {
      this.filterCriteriaForDevices.selectedStationDevicePosition = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedStationDevicePosition = "";
    }
    this.searchDevices();
  }
  afterSelectingGateArray(event) {
    this.currentSelectedFilter = 'gateArray';
    if (event) {
      this.filterCriteriaForDevices.selectedGateArray = JSON.stringify(event.split(','));
    } else {
      this.filterCriteriaForDevices.selectedGateArray = "";
    }
    this.searchDevices();
  }
  afterSelectingArrayPosition(event) {

    this.currentSelectedFilter = 'arrayPosition';
    if (event) {
      let arr = []

      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      let str = JSON.stringify(arr);
      this.filterCriteriaForDevices.selectedArrayPosition = str;
    }
    else {
      this.filterCriteriaForDevices.selectedArrayPosition = ""
    }
    this.searchDevices();
  }
  afterSelectingBusId(event) {
    this.currentSelectedFilter = 'vehicleId';
    if (event) {
      let arr = []
      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      this.selectedBusIds = arr;
      let str = JSON.stringify(arr);
      this.filterCriteriaForDevices.selectedBusIds = str;
      // this.getBusPositions(arr);
    } else {
      this.selectedBusIds = [];
      this.filterCriteriaForDevices.selectedBusIds = "";
      this.devicePositions = [];
      this.filterCriteriaForDevices.selectedDevicePositions = "";
      // this.getBusPositions([]);
    }
  }

  afterSelectingPositions(event) {
    this.currentSelectedFilter = 'devicePosition';
    if (event) {
      let arr = []

      if (typeof event === 'number') {
        arr.push(event);
      } else {
        arr = event.split(',');
      }
      arr = arr.map(Number);
      let str = JSON.stringify(arr);
      this.filterCriteriaForDevices.selectedDevicePositions = str;
    }
    else {
      this.filterCriteriaForDevices.selectedDevicePositions = ""
    }
    this.searchDevices();
  }
  getHierarchyData(filter) {
    this.isHierarchyDisabled = false;
    this.deviceController.getDeviceWithFilterUsingPOST(filter).subscribe((response: any) => {
      // if (this.currentSelectedFilter === 'deviceType') {
      //   this.agencies = response.agencies;
      // }
      // if (['deviceType', 'agency'].includes(this.currentSelectedFilter)) {
      //   this.operators = response.operators;
      // }
      // if (['deviceType', 'agency', 'operator', 'facility', 'station', 'subStation', 'stationDevicePosition', 'gateArray'].includes(this.currentSelectedFilter)) {
      //   if (this.deviceType.deviceTypeName === 'Reversible Gate Barrier') {
      //     this.stations = response.station;
      //     this.subStation = response.subStation;

      //     this.stationDevicePositions = response.positionName.map(item => {
      //       return { key: item }
      //     });
      //     this.gateArray = response.gateArray;
      //   } else if (this.deviceType.deviceTypeName === 'Ticket Vending Machine') {
      //     this.stations = response.station;
      //     this.subStation = response.subStation;
      //     if (response.positionName) {
      //       this.stationDevicePositions = response.positionName.map(item => {
      //         return { key: item }
      //       });
      //     }
      //   } else {
      //     this.facilities = response.facilities&&response.facilities.length?response.facilities: []
      //     if (response.vehicleId) {
      //       this.busIds = response.vehicleId.map(item => {
      //         return { vehicleId: item }
      //       });
      //     }
      //     if (response.devicePositions) {

      //       this.devicePositions = response.devicePositions.map(item => {
      //         return { key: item }
      //       });
      //     }

      //   }
      // }

      // // this.faultsList = response.activeFaultCodes;
      // if (response.agencies&&response.agencies.length === 0) {
      //   this.filterCriteriaForDevices.selectedAgencies = ""
      // }
      // if (response.operators&&response.operators.length === 0) {
      //   this.filterCriteriaForDevices.selectedOperators = ""
      // }
      // if (response.facilities&&response.facilities.length === 0) {
      //   this.filterCriteriaForDevices.selectedFacilities = ""
      // }
      // if (response.vehicleId&&response.vehicleId.length === 0) {
      //   this.filterCriteriaForDevices.selectedBusIds = ""
      // }
      // if (response.devicePositions&&response.devicePositions.length === 0) {
      //   this.filterCriteriaForDevices.selectedDevicePositions = ""
      // }
      // if(response.station&&response.station.length === 0) {
      //   this.filterCriteriaForDevices.selectedStations = ""
      // }
      // if (response.subStation&&response.subStation.length === 0) {
      //   this.filterCriteriaForDevices.selectedSubStations = ""
      // }
      // if (response.devicePositions&&response.devicePositions.length === 0) {
      //   this.filterCriteriaForDevices.selectedStationDevicePosition = ""
      // }
      // if(response.gateArray&&response.gateArray.length === 0) {
      //   this.filterCriteriaForDevices.selectedGateArray = ""
      // }

      if (response.gateArray && response.gateArray.length) {
        response.gateArray = response.gateArray.filter(item => {
          return item.arrayName !== null
        })
      }


      switch (this.currentSelectedFilter) {
        case 'deviceType': this.agencies = response.agencies;
          this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'fault': this.agencies = response.agencies;
          this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'operation': this.agencies = response.agencies;
          this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'connection': this.agencies = response.agencies;
          this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'agency': this.operators = response.operators;
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.faultsList = [...response.activeFaultCodes];
          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {
            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'operator':
          this.facilities = response.facilities;
          this.stations = response.station;
          this.subStation = response.subStation;
          this.faultsList = [...response.activeFaultCodes];
          this.gateArray = response.gateArray;
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {
            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'facility':
          this.faultsList = [...response.activeFaultCodes];
          if (response.vehicleId) {
            this.busIds = response.vehicleId.map(item => {
              if (item) {
                return { busId: item }
              }
            });
          }
          if (response.devicePositions) {

            this.devicePositions = response.devicePositions.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'busId': if (response.devicePositions) {
          this.faultsList = [...response.activeFaultCodes];
          this.devicePositions = response.devicePositions.map(item => {
            if (item) {
              return { key: item }
            }
          });
        }
        case 'station':
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        case 'subStation': this.gateArray = response.gateArray;
          this.faultsList = [...response.activeFaultCodes];
          if (response.positionName) {
            this.stationDevicePositions = response.positionName.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
        // case 'stationDevicePosition': this.gateArray = response.gateArray;
        //   break;
        case 'gateArray':
          this.faultsList = [...response.activeFaultCodes];
          if (response.arrayPosition) {
            this.arrayPositions = response.arrayPosition.map(item => {
              if (item) {
                return { key: item }
              }
            });
          }
          break;
      }


      if (response.agencies && response.agencies.length === 0) {
        this.filterCriteriaForDevices.selectedAgencies = "";
        this.agencies = []
      }
      if (response.operators && response.operators.length === 0) {
        this.operators = []
        this.filterCriteriaForDevices.selectedOperators = ""
      }
      if (response.facilities && response.facilities.length === 0) {
        this.facilities = []
        this.filterCriteriaForDevices.selectedFacilities = ""
      }
      if (response.vehicleId && response.vehicleId.length === 0) {
        this.busIds = []
        this.filterCriteriaForDevices.selectedBusIds = ""
      }
      if (response.devicePositions && response.devicePositions.length === 0) {
        this.devicePositions = []
        this.filterCriteriaForDevices.selectedDevicePositions = ""
      }
      if (response.station && response.station.length === 0) {
        this.stations = []
        this.filterCriteriaForDevices.selectedStations = ""
      }
      if (response.subStation && response.subStation.length === 0) {
        this.subStation = []
        this.filterCriteriaForDevices.selectedSubStations = ""
      }
      if (response.positionName && response.positionName.length === 0) {
        this.stationDevicePositions = []
        this.filterCriteriaForDevices.selectedStationDevicePosition = ""
      }
      if (response.gateArray && response.gateArray.length === 0) {
        this.gateArray = []
        this.filterCriteriaForDevices.selectedGateArray = ""
      }

      if (response.arrayPosition && response.arrayPosition.length === 0) {
        this.arrayPositions = []
        this.filterCriteriaForDevices.selectedArrayPosition = ""
      }
      if (response.activeFaultCodes && response.activeFaultCodes.length === 0) {
        this.faultsList = []
        this.filterCriteriaForDevices.selectedFaultsStatus = ""
      }
    });
  }
  getBusIds(filter) {
    this.deviceController.getDeviceWithBusPositionUsingPOST(filter).subscribe((response: any) => {
      // this.busIds = response.devicePositions //response.content;
      this.busIds = response.vehicleId.map(item => {
        return { vehicleId: item }
      });
      // this.getBusPositions(this.selectedBusIds, true);
      this.devicePositions = response.devicePositions.map(item => {
        return { key: item }
      });
      // this.searchDevices();
      if (response.devicePositions.length === 0) {
        this.devicePositions = [];
        this.isDevicePosition = true;
        this.selectedBusIds = [];
        this.filterCriteriaForDevices.selectedBusIds = "";
        this.filterCriteriaForDevices.selectedDevicePositions = "";
      }
    })
  }
  getBusPositions(busIds, refreshList?: any) {
    if (busIds && busIds.length) {
      this.isDevicePosition = false;

      let devicePos = []
      busIds.forEach((item) => {
        const arr = this.busIds.filter(el => el.vehicleId === parseInt(item));
        if (arr && arr.length) {
          devicePos.push(...arr[0].devicePositions)
        }
      });
      devicePos = devicePos.filter((item, i, ar) => ar.indexOf(item) === i);
      let arr = devicePos.map(item => {
        return { key: item }
      });
      this.devicePositions = arr;
    } else {
      this.isDevicePosition = true;
      this.devicePositions = [];
    }
    if (!refreshList) {
      this.searchDevices();
    }
  }

  searchDevices(isSortViewClicked?: boolean) {
    let updated_select_device_type_error;
    let updated_select_device_type_message;
    updated_select_device_type_error = this.translateService.instant(this.SELECT_DEVICE_TYPE_ERROR); 
    updated_select_device_type_message = this.translateService.instant(this.SELECT_DEVICE_TYPE_MESSAGE);    
   
    this.mapEnabled = false;
    var filter: any
    let selectedFaultsStatus = `{\"reason_code\":{\"$in\":${this.filterCriteriaForDevices.selectedFaultsStatus}}}`;
    let selectedOperationalStatus = `{\"operational_status\":\"${this.filterCriteriaForDevices.selectedOperationalStatus}\"}`;
    let selectedConnectionStatus = `{\"connection_state\":\"${this.filterCriteriaForDevices.selectedConnectionStatus}\"}`;
    let deviceTypeId = `{\"device_type_id\":${parseInt(this.filterCriteriaForDevices.deviceTypeId)}}`;
    let selectedAgencies = `{\"agency_name\":{\"$in\":${this.filterCriteriaForDevices.selectedAgencies}}}`;
    let selectedFacilities = `{\"facility_name\":{\"$in\":${this.filterCriteriaForDevices.selectedFacilities}}}`;
    let selectedOperators = `{\"operator_name\":{\"$in\":${this.filterCriteriaForDevices.selectedOperators}}}`;
    let selectedBusIds = `{\"vehicle_id\":{\"$in\":${this.filterCriteriaForDevices.selectedBusIds}}}`;
    let selectedDevicePositions = `{\"position\":{\"$in\":${this.filterCriteriaForDevices.selectedDevicePositions}}}`;
    let selectedStations = `{\"station_name\":{\"$in\":${this.filterCriteriaForDevices.selectedStations}}}`;
    let selectedSubStations = `{\"sub_station_name\":{\"$in\":${this.filterCriteriaForDevices.selectedSubStations}}}`;
    let selectedStationDevicePosition = `{\"position_name\":{\"$in\":${this.filterCriteriaForDevices.selectedStationDevicePosition}}}`;
    let selectedGateArray = `{\"array_name\":{\"$in\":${this.filterCriteriaForDevices.selectedGateArray}}}`;
    let selectedArrayPosition = `{\"array_position\":{\"$in\":${this.filterCriteriaForDevices.selectedArrayPosition}}}`;
    let queryArr = []
    this.selectedDevices = [];
    for (const property in this.filterCriteriaForDevices) {
      if (typeof (this.filterCriteriaForDevices[property]) !== 'object' && this.filterCriteriaForDevices[property] !== '') {
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.SELECT_FAULT_CODE") {
          queryArr.push(selectedFaultsStatus)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.NO_FAULTS") {
          queryArr.push(`{\"fault_status\":\"None\"}`)
        }
        if (property === 'selectedFaultsStatus' && this.faultSelectionType == "COMMON.ANY_FAULT") {
          queryArr.push(`{\"fault_status\":{\"$in\":[\"Out of Service\",\"degraded\"]}}`)
        }
        if (property === 'selectedOperationalStatus' && this.selectedOperationalStatus !== 'COMMON.ANY_STATUS') {
          queryArr.push(selectedOperationalStatus)
        }
        if (property === 'selectedConnectionStatus' && this.selectedConnectionStatus !== 'COMMON.ANY_STATUS') {
          queryArr.push(selectedConnectionStatus)
        }
        if (property === 'deviceTypeId') {
          queryArr.push(deviceTypeId)
        }
        if (property === 'selectedAgencies') {
          queryArr.push(selectedAgencies)
        }
        if (property === 'selectedFacilities') {
          queryArr.push(selectedFacilities)
        }
        if (property === 'selectedOperators') {
          queryArr.push(selectedOperators)
        }
        if (property === 'selectedBusIds') {
          queryArr.push(selectedBusIds)
        }
        if (property === 'selectedDevicePositions') {
          queryArr.push(selectedDevicePositions)
        }
        if (property === 'selectedStations') {
          queryArr.push(selectedStations)
        }
        if (property === 'selectedSubStations') {
          queryArr.push(selectedSubStations)
        }
        if (property === 'selectedStationDevicePosition') {
          queryArr.push(selectedStationDevicePosition)
        }
        if (property === 'selectedGateArray') {
          queryArr.push(selectedGateArray)
        }
        if (property === 'selectedArrayPosition') {
          queryArr.push(selectedArrayPosition)
        }

      }
      if (typeof (this.filterCriteriaForDevices[property]) === 'object' && Object.keys(this.filterCriteriaForDevices[property]).length) {
        queryArr.push(this.locationQueryGen(this.filterCriteriaForDevices[property]))
      }
    }

    if (queryArr.length && this.filterCriteriaForDevices.deviceTypeId != "") {
      filter = {
        "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedCustomer.customerId}},${queryArr}]}`
      }
      console.log("query array", filter);
      if (['deviceType', 'operation', 'fault', 'connection', 'agency', 'operator', 'facility', 'station', 'subStation', 'stationDevicePosition', 'gateArray', 'arrayPosition'].includes(this.currentSelectedFilter)) {
        this.getHierarchyData(filter);
        // this.getBusIds(filter);
      }
      this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((x: any) => {
        let devicesForfilter = x.content.map((y: any) => {
          return { ...y, isChecked: false }
        });
        if (isSortViewClicked) {
          const arr = [];
          devicesForfilter.forEach(item => {
            const isExist = this.objectExists('deviceId', item.deviceId, this.selectedDevicesForFilter);
            if (isExist) {
              item.isChecked = true;
              arr.push(item);
            }
          });
          arr.forEach(item => {
            item.isChecked = true;
            this.onSelectDevice(item);
          });
        }
        this.devices = devicesForfilter;
        this.devicesForFilter = devicesForfilter;
        this.devicesFound = this.devicesForFilter.length;
        this.devices = PaginationComponent.processPages(this.devices, this.PAGES, this.PER_PAGE)
        this.PAGES = this.devices.length;
        this.CURR_PAGE = 1;
        this.CURRENT_PAGE = 1;
        //this.selectedDevices = this.devices;
        console.log("search devices", this.devices);

      })
      this.mapEnabled = true;
      if (this.mapEnabled) {
        setTimeout(() => {
          this.loadMap();
        }, 500);
      }
    } else {
      this.intercom.showToaster(updated_select_device_type_error, updated_select_device_type_message, TOASTER_TYPES.ERROR);
      this.devices = []
    }

  }
  selectedViewOptions(event, option) {
    if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE') {
      this.devices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES') {
      this.devicesForFilter.forEach((x: any) => {
        if (!x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = true;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION') {
      this.devices[this.CURR_PAGE - 1].forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    } else if (option.key === 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION') {
      this.devicesForFilter.forEach((x: any) => {
        if (x.isChecked) {
          this.onSelectDevice(x);
        }
        x.isChecked = false;
      });
    }
    this.showMenu = false;
  }
  selectedDevices: any = [];
  onSelectDevice(device) {
    console.log("device", device)
    console.log("this.selectedDevices.filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)

    if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevices = this.selectedDevices.filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }
    else if (this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length) {
      this.selectedDevices = this.selectedDevices.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } });
      // console.log("device removed", this.selectedDevices)
      this.selectedDevicesView = this.selectedDevicesView.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } })
    } else {
      this.selectedDevices.push(device)
      console.log("device added", this.selectedDevices)

      console.log("device added length", this.selectedDevices.length)

    }
    this.selectedDevicesForFilter = this.selectedDevices;
    this.filteredSelectedDevices = this.selectedDevices;
    //this.selectedDevicesView = this.filteredSelectedDevices;
    this.checkPageValidation();
  }

  ss(x: any) {
    this.selectedDevices = [...x];
    this.selectedDevicesView = this.selectedDevices;
    this.selectedDevicesForFilter = this.selectedDevices;
    this.filteredSelectedDevices = this.selectedDevices;
    this.updatePaginatedSelection();
    this.checkPageValidation();
  }

  updatePaginatedSelection() {
    for (let i of this.devices) {
      for (let j of i) {
        if (this.selectedDevices.map(({ deviceId }) => deviceId).indexOf(j.deviceId) >= 0) {
          j.isChecked = true
        } else {
          j.isChecked = false
        }
      }
    }
  }

  onSelectDeviceView(device) {
    console.log("device", device)
    console.log(" this.selectedDevicesView .filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", this.selectedDevicesView.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)

    if (this.selectedDevicesView.length && this.selectedDevicesView.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevicesView = this.selectedDevicesView.filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }
    this.onSelectDevice(device)
    //this.selectedDevicesView = this.filteredSelectedDevices;
    this.checkPageValidation();
  }


  resetFilter() {
    this.filterCriteriaForDevices.selectedConnectionStatus = "";
    this.filterCriteriaForDevices.selectedFaultsStatus = "";
    this.filterCriteriaForDevices.selectedOperationalStatus = "";
    this.filterCriteriaForDevices.deviceTypeId = "";
    this.selectedDeviceType = "";
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.faultSelectionType = undefined;
    this.filterCriteriaForDevices.location = {};
    this.elDeviceType.resetLabel();
    this.elConnectionState.resetLabel();
    this.elOperationalState.resetLabel();
    this.elFaultSelection.resetLabel();
    this.devices = [];
    this.devicesForFilter = [];
    this.filteredSelectedDevices = [];
    this.selectedDevices = [];
    this.filterCriteriaForDevices.selectedAgencies = "";
    this.selectedAgency = undefined;
    this.agencies = [];
    this.filterCriteriaForDevices.selectedOperators = "";
    this.selectedOperator = undefined;
    this.operators = [];
    this.filterCriteriaForDevices.selectedFacilities = "";
    this.selectedFacility = undefined;
    this.facilities = [];
    this.filterCriteriaForDevices.selectedBusIds = "";
    this.selectedBusId = undefined;
    this.busIds = [];
    this.filterCriteriaForDevices.selectedDevicePositions = "";
    this.devicePositions = [];
    this.filterCriteriaForDevices.selectedStations = "";
    this.stations = [];
    this.selectedStation = undefined;
    this.filterCriteriaForDevices.selectedSubStations = "";
    this.subStation = [];
    this.selectedSubStation = undefined;
    this.filterCriteriaForDevices.selectedStationDevicePosition = "";
    this.stationDevicePositions = [];
    this.selectedStationDevicePosition = undefined;
    this.filterCriteriaForDevices.selectedGateArray = "";
    this.gateArray = [];
    this.selectedGateArray = undefined;
    this.filterCriteriaForDevices.selectedArrayPosition = '';
    this.arrayPositions = [];
    this.selectedArrayPosition = undefined;
    //this.searchDevices();
  }

  afterSelectingDeviceType(event) {
    this.selectedDeviceType = event.deviceType;
    this.deviceType = event;
    console.log("device type selected", event);
    this.filterCriteriaForDevices.location = {};
    // this.createCampaignData.targetType = event.deviceType;
    // this.createCampaignData.targetTypeId = event.deviceTypeId;
    this.filterCriteriaForDevices.deviceTypeId = "" + event.deviceTypeId;
    this.currentSelectedFilter = 'deviceType';
    this.filterCriteriaForDevices.selectedAgencies = "";
    this.selectedAgency = undefined;
    this.agencies = [];
    this.filterCriteriaForDevices.selectedOperators = "";
    this.selectedOperator = undefined;
    this.operators = [];
    this.filterCriteriaForDevices.selectedStations = "";
    this.stations = [];
    this.selectedStation = undefined;
    this.filterCriteriaForDevices.selectedSubStations = "";
    this.subStation = [];
    this.selectedSubStation = undefined;
    this.filterCriteriaForDevices.selectedStationDevicePosition = "";
    this.stationDevicePositions = [];
    this.selectedStationDevicePosition = undefined;
    this.filterCriteriaForDevices.selectedGateArray = "";
    this.gateArray = [];
    this.selectedGateArray = undefined;
    this.filterCriteriaForDevices.selectedFacilities = "";
    this.selectedFacility = undefined;
    this.facilities = [];
    this.filterCriteriaForDevices.selectedBusIds = "";
    this.selectedBusId = undefined;
    this.busIds = [];
    this.filterCriteriaForDevices.selectedDevicePositions = "";
    this.devicePositions = [];
    if (this.selectedDeviceType == "27") {
      this.sortOptions = [...this.sortOptionsForGATE]
    } else if (this.selectedDeviceType == "30") {
      this.sortOptions = [...this.sortOptionsForTVM]
    } else {
      this.sortOptions = [...this.sortOptionsForBusValidator]
    }
    this.filterCriteriaForDevices.selectedConnectionStatus = "";
    this.filterCriteriaForDevices.selectedFaultsStatus = "";
    this.filterCriteriaForDevices.selectedOperationalStatus = "";
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.faultSelectionType = undefined;
    this.elConnectionState.resetLabel();
    this.elOperationalState.resetLabel();
    this.elFaultSelection.resetLabel();
    this.searchDevices();

  }

  conStateChange(type: string, data: any) {
    // this.selectedConnectionStatus = data.value;
    this.changeRadioButton(data.value, type);
  }

  showBusFilters() {
    if (!this.deviceType || this.deviceType.deviceTypeName === 'Bus Validator_v2') {
      return true;
    }
  }
  showTvmGateFilters() {
    if (this.deviceType && (this.deviceType.deviceTypeName === 'Reversible Gate Barrier' || this.deviceType.deviceTypeName === 'Ticket Vending Machine')) {
      return true;
    }
  }

}
