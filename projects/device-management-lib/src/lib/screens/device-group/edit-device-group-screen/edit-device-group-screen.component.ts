import { Component, OnInit, ViewChild, Input, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, Page, PaginationComponent, TOASTER_TYPES } from 'common-lib';
import { Router } from '@angular/router';
import {
  DeviceControllerService, DeviceTypeControllerService,
  DeviceGroupControllerService, DeviceGroupDTO
} from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import * as _ from 'lodash';
import { ConfirmationPopupComponent } from '../../../components/confirmation-popup/confirmation-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

declare let FullscreenControl;

@Component({
  selector: 'lib-edit-device-group-screen',
  templateUrl: './edit-device-group-screen.component.html',
  styleUrls: ['../../device-common-screen.scss']
})
export class EditDeviceGroupScreenComponent implements OnInit, OnDestroy {

  NEXT = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.NEXT';
  CANCEL = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.CANCEL';
  EDIT_GROUP = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.EDIT_GROUP';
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
  SAVE_GROUP = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.SAVE_GROUP';
  DEVICE_GROUP_NAME_ERROR = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_NAME_ERROR';
  DEVICE_GROUP_DESCRIPTION_ERROR = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_DESCRIPTION_ERROR';
  DEVICE_GROUP_UPDATED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_UPDATED';
  DEVICE_GROUP_CREATED_SUCCESS = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_CREATED_SUCCESS';
  UPDATED_FAILED_DUE_TO = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.UPDATED_FAILED_DUE_TO';
  ACCESS_DENIED = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.NOT_HAVE_PERMISSION';

  @ViewChild('child') child: any;
  @ViewChild('forBtnValue') forBtnValue: any;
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
  faultsList: any[];
  faultSelectionArr = [
    {
      type: 'COMMON.ANY_FAULT'
    },
    // {
    //   type: 'Specific Fault Code'
    // },
    {
      type: 'COMMON.SELECT_FAULT_CODE'
    },
    {
      type: 'COMMON.NO_FAULTS'
    },
    {
      type: 'COMMON.UNFILTERED'
    }];

  faultSelectionType = 'COMMON.UNFILTERED';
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
      value: 'busId'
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
  searchSelectedModel: string;
  filteredSelectedDevices: any;
  selectedDevicesForFilter: any = [];
  //@ViewChild('dgnDeviceType') elDeviceType: any;
  @ViewChild('dgnConnectionState') elConnectionState: any
  @ViewChild('dgnFaultSelection') elFaultSelection: any
  @ViewChild('dgnOperationalState') elOperationalState: any
  @ViewChild('menu') menu;
  @Input() public showMenu = false;
  selectedBusIds = [];
  agencies = []
  selectedAgency: any;
  selectedOperator: any
  operators = []
  busIds = []
  selectedBusId: any;
  facilities = []
  selectedFacility: any;
  busPositions = [];
  devicePositions = [];
  isHierarchyDisabled = true;
  isDevicePosition = true;
  currentSelectedFilter = '';
  hierarchyOrder = ['agency', 'operator', 'facility', 'busId', 'devicePosition'];
  isDisabled: boolean = false;
  @ViewChild('ndgFPg') elPagination: any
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
      value: 'busId'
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
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    private deviceController: DeviceControllerService,
    private deviceGroupController: DeviceGroupControllerService,
    private deviceTypeControllerService: DeviceTypeControllerService,
    private dialog: MatDialog,
    private translateService: TranslateService
  ) {
    this.cols = ['operationalStatus', 'activeFaults'];
  }

  deviceTypeName: "";
  selectedConnectionStatus = 'COMMON.ANY_STATUS';
  selectedFaultsStatus: any;
  selectedOperationalStatus = 'COMMON.ANY_STATUS';
  selectedDevicesView: any;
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
  createDBtn = ''
  contentOptions = {
    createBtn: this.NEXT,
    cancleBtn: this.CANCEL,
    tab: [this.EDIT_GROUP],
    isDisabled: this.isDisabled,
    onCreateClicked: this.saveDevice.bind(this),
    onCancleClicked: this.cancleClicked.bind(this) 
  };
  tabs = [this.DEVICE_DETAILS, this.SELECT_DEVICES];
  activeTab = this.DEVICE_DETAILS;
  editDeviceForm: FormGroup;
  selectedDeviceGroup;
  selectedDeviceGroupId: any;
  searchModel: string;
  content = []; // Rendred Content
  missedFields = [];
  filteredContents = null;

  deviceTypeOptions: object[] = [];
  deviceType: any = {};

  hardwareComponentsOptions: object[] = [];
  harwareComponent: any = false;
  harwarePosition: any = false;

  mapEnabled = false;
  showTable = false;

  displayedColumns: string[] = ['deviceId', 'logicalDeviceId', 'serialNo', 'connectionState', 'faultStatus', 'operationalStatus'];
  dataSource = new MatTableDataSource<any>();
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
  deviceTypeId;

  filterCriteria = {
    $and: [{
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
  theme: any;
  isLoading = false;
  page = new Page();
  rows = [];

  groupCount: number;
  selectedDevicesId = [];
  preExitendDevices = [];
  updateData = {
    create: false,
    deviceGroupName: "",
    deviceDescription: "",
    deviceCount: 0
  }
  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 18;
  PAGES = 0;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  cancleClicked() {
    this.onCancel();
  }

  valueChange(value) {
    this.remainingText = 500 - value.length;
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
    const updated_device_group_updated= this.translateService.instant(this.DEVICE_GROUP_UPDATED);
    const updated_device_group_created_success = this.translateService.instant(this.DEVICE_GROUP_CREATED_SUCCESS);

    if (this.activeTab === this.DEVICE_DETAILS) {
      if (!this.validate()) {
        console.log(this.editDeviceForm.hasError);
        console.log("missed fields>>>>>>>>>", this.missedFields);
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
      if (this.editDeviceForm.invalid) {
        this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
        return;
      }
      this.contentOptions.createBtn = this.SAVE_GROUP;
      this.child.selectTab(1);
      this.forBtnValue.changeTab();
      this.checkPageValidation();
    } else {
      this.updateData.deviceCount = this.selectedDevices.length;
      this.updateData.deviceDescription = this.getformControls().deviceGroupDescription.value;
      this.updateData.deviceGroupName = this.getformControls().deviceTypeName.value;

      const dialogRef = this.dialog.open(ConfirmationPopupComponent, {
        data: this.updateData
      });
      dialogRef.afterClosed().subscribe(d => {
        if (d === null) {
          return false;
        }
        console.log("popup closed")

        if (!this.validate()) {
          console.log(this.editDeviceForm.hasError);
          console.log("missed fields>>>>>>>>>", this.missedFields);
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
        if (this.editDeviceForm.invalid) {
          this.intercom.showToaster(updated_form_validation_failed, updated_enter_valid_data, TOASTER_TYPES.ERROR);
          return;
        }

        if (!this.selectedDevices.length) {
          this.intercom.showToaster(updated_no_device_selected, updated_select_devices_message, TOASTER_TYPES.ERROR);
          return;
        }

        if (this.getformControls()) {
          let params: DeviceGroupDTO | any;
          const deviceIds = this.selectedDevices.map(device => { return device.deviceId });
          console.log('Selected: ', deviceIds);
          params = {
            description: this.getformControls().deviceGroupDescription.value,
            deviceIds: deviceIds,
            groupName: this.getformControls().deviceTypeName.value,
            groupId: this.selectedDeviceGroupId
          }
          console.log("Pyshed: ", params);
          // updateDeviceGroupUsingPost
          this.deviceGroupController.updateDeviceGroupUsingPOST(params).subscribe((resp) => {
            this.intercom.publish('selectedDeviceGroup', resp);
            this.intercom.showToaster(updated_device_group_updated, updated_device_group_created_success, TOASTER_TYPES.SUCCESS);
            this.onCancel();
          }, (err) => {
            let errorDetail = err?.error?.message||'undefined';
            let title = err?.error?.status;
            let desc = this.translateService.instant(this.UPDATED_FAILED_DUE_TO, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          });
        }
      })
    }
  }


  changeView(view: string) {
    this.showView = view;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    // this.getDeviceTypes();
    this.getActiveFaults();
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = customer;
    });
    this.selectedDeviceGroup = this.intercom.getPersist('selectedDeviceGroup');
    console.log("this.selectedDeviceGroup ", this.selectedDeviceGroup)
    if (!this.selectedDeviceGroup && Object.keys(this.selectedDeviceGroup).length === 0) {
      this.router.navigateByUrl('/screens/device-mgmt/view-device-group');
    }
    console.log('DDD:: ', this.selectedDeviceGroup);
    this.deviceType = this.selectedDeviceGroup.deviceType;
    this.deviceTypeName = this.selectedDeviceGroup.deviceTypeName
    this.filterCriteriaForDevices.deviceTypeId = this.selectedDeviceGroup.deviceTypeId;
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data?.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((resp: any) => {
          this.deviceTypeOptions = resp.content;
        });
      }
    });
    this.editDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^([-. &_a-zA-Z0-9])+$/)), Validators.maxLength(255), Validators.minLength(3)]),
      deviceGroupDescription: new FormControl(null,
        [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
    });
    this.editDeviceForm.patchValue({
      deviceTypeName: this.selectedDeviceGroup.groupName,
      deviceGroupDescription: this.selectedDeviceGroup.description
    });
    this.value = this.selectedDeviceGroup.description;
    this.valueChange(this.selectedDeviceGroup.description);
    this.groupCount = this.selectedDeviceGroup.totalDeviceCount;
    this.selectedDeviceGroupId = this.selectedDeviceGroup.id;
    if (this.selectedDeviceGroupId != null) {
      this.deviceGroupController.getDeviceGroupSummaryUsingGET(this.selectedDeviceGroup.id).subscribe((respd: any) => {
        console.log('DADSXC: ', respd, respd.content[0].deviceTypeId);
        this.selectedDeviceType = respd.content[0].deviceType;
        if (this.selectedDeviceType == "27") {
          this.sortOptions = [...this.sortOptionsForGATE]
        } else if (this.selectedDeviceType == "30") {
          this.sortOptions = [...this.sortOptionsForTVM]
        } else {
          this.sortOptions = [...this.sortOptionsForBusValidator]
        }
        this.deviceType = respd.content[0].deviceType;
        this.deviceTypeName = respd.content[0].deviceTypeName
        //this.deviceType = respd.content[0];
        this.deviceTypeId = respd.content[0].deviceTypeId;
        this.filterCriteriaForDevices.deviceTypeId = this.deviceTypeId;
        this.preExitendDevices = respd.content;
        // this.devicesForFilter = this.preExitendDevices;
        // this.selectedDevices = this.preExitendDevices;
        // this.devicesFound = this.devicesForFilter.length;
        //this.filteredSelectedDevices = [...this.preExitendDevices];
        // this.selectedDevices.forEach(el => {
        //   this.preExitendDevices = this.devicesForFilter.map((x => { if (el.deviceId === x.deviceId) { x.isChecked = true; } return x; }))
        // });
        // this.preExitendDevices = PaginationComponent.processPages(this.preExitendDevices, this.PAGES, this.PER_PAGE);        
        // this.devices = [...this.preExitendDevices];
        if (this.preExitendDevices.length) {
          this.deviceSelectCheck = true;
        } else {
          this.deviceSelectCheck = false;
        }
        // this.PAGES = this.preExitendDevices.length;
        this.selectedDevicesId = respd.content.map(d => d.logicalDeviceId);
        console.log('DADSXC: ', respd, respd.content[0].deviceTypeId);


        let filter = {
          "filterCriteria": `{\"$and\":[{\"customer_id\":${this.selectedDeviceGroup.customerId}},{\"device_type_id\":${parseInt(this.selectedDeviceGroup.deviceTypeId)}}]}`
        }

        console.log("query array", filter);
        this.currentSelectedFilter = 'deviceType';
        this.getHierarchyData(filter);
        // this.getBusIds(filter);
        this.deviceController.getDeviceDetailsBySearchUsingPOST(filter, 0, 2000, this.sortType).subscribe((x: any) => {
          let devicesForfilter = x.content.map((y: any) => {
            return { ...y, isChecked: false }
          });

          let selDevices = []
          // devicesForfilter.map(el => {
          //   selDevices = this.preExitendDevices.map((x => { if (el.deviceId === x.deviceId) { el.isChecked = true;
          //   } return el; }))
          // });
          devicesForfilter.forEach(k => {
            let ispresent = this.preExitendDevices.find(p => p.deviceId == k.deviceId);
            if (ispresent) {
              k.isChecked = true
              selDevices.push(k)
            }
          })
          // this.selectedDevices.forEach(el => {
          //   this.filteredSelectedDevices = this.devicesForFilter.map((x => { if (el.deviceId === x.deviceId) { x.isChecked = true; } return x; }))
          // });
          console.log("selDevices>>>>>>>>>", selDevices)
          this.selectedDevicesView = selDevices;
          this.selectedDevices = selDevices;
          this.preExitendDevices = devicesForfilter;
          this.devicesForFilter = devicesForfilter;
          this.devicesFound = this.devicesForFilter.length;
          this.preExitendDevices = PaginationComponent.processPages(this.preExitendDevices, this.PAGES, this.PER_PAGE)
          this.devices = [...this.preExitendDevices];
          this.PAGES = this.preExitendDevices.length;
          this.CURR_PAGE = 1;
          //this.selectedDevices = this.devices;
          console.log("search devices", this.preExitendDevices);

        })
        if (this.mapEnabled) {
          setTimeout(() => {
            this.loadMap();
          }, 500);
        }


        //  this.onGoClicked(true);
      });
    }
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    });
  }

  getformControls() {
    return this.editDeviceForm.controls;
  }

  validate() {
    this.missedFields = [];
    this.editDeviceForm.markAllAsTouched();
    if (this.getVal('deviceTypeName').length === 0 || this.getVal('deviceGroupDescription').length === 0) {
      return false;
    }
    return true;
  }
  getVal(key) {

    const v = this.editDeviceForm.get(key).value || '';
    console.log(key, v);
    if (v.length === 0) { this.missedFields.push(key); }
    return v;
  }

  checkTabAfterValue(createDBtn) {
    this.contentOptions.createBtn = createDBtn.createBtn
    this.contentOptions.isDisabled = createDBtn.isDisabled
    if(this.showView === 'map'){
      this.onMapClicked();
    }
  }

  onMapClicked() {
    console.log(this.mapEnabled);
    this.mapEnabled = !this.mapEnabled;
    setTimeout(() => { this.loadMap(); }, 500);
  }

  // updateSearchModel(searched) {
  // console.log(searched);
  // if (searched.search === '' && searched.value.length === 0) {
  // this.dataSource.data = this.content;
  // } else {
  // this.dataSource.data = searched.value;
  // }
  filteredDevices: any;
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
      this.elPagination.resetPage();
      this.devicesFound = filterData.length;
      console.log('filtered devices on search text', this.preExitendDevices, this.filteredDevices);
    } else {
      this.devices = PaginationComponent.processPages(this.devicesForFilter, 0, this.PER_PAGE)
      this.PAGES = this.devices.length;
      this.CURR_PAGE = 1;
      this.elPagination.resetPage();
      this.devicesFound = this.devicesForFilter.length;
    }
  }

  updateSelectedSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      this.selectedDevicesView = this.selectedDevices.filter((x: any) => {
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
  afterSelectingDeviceType1(label) {
    this.deviceType = label;
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(label.deviceTypeId)
      .subscribe(d => {
        this.hardwareComponentsOptions = d;
      });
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

  afterSelectingDataView(event) {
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

  afterFaultSelection(event) {
    this.faultSelectionType = event.type;
    this.currentSelectedFilter = 'fault';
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


  afterSelectingDeviceType(event) {
    this.currentSelectedFilter = 'deviceType';
    this.selectedDeviceType = event.deviceType
    this.deviceType = event;
    console.log("device type selected", event);
    this.filterCriteriaForDevices.location = {};
    // this.createCampaignData.targetType = event.deviceType;
    // this.createCampaignData.targetTypeId = event.deviceTypeId;
    this.filterCriteriaForDevices.deviceTypeId = "" + event.deviceTypeId;
    this.searchDevices();

  }


  afterSelectingHardwareComponent(label) {
    this.harwareComponent = label;
  }

  afterSelectingHardwarePosition(label) {
    this.harwarePosition = label;
  }

  onGoClicked(auto: boolean) {
    this.showTable = true;
    this.onFilter();
    // if (this.mapEnabled == true) {
    // let filter_criteria = {
    // $and: [
    // { device_type_id: this.deviceType.deviceTypeId },
    // { location: { ...this.filterCriteria.$and[1].location } }
    // ]
    // };
    // this.deviceGroupController.searchDevicesByFiterCriteriaUsingPOST({
    // filterCriteria: JSON.stringify(filter_criteria)
    // }).subscribe(resp => {
    // this.dataSource = new MatTableDataSource<any>(resp);
    // this.getDevicessByGeofence();
    // });
    // } else {
    // const hardwareId = this.harwareComponent.hardwareId;
    // const hardwarePosition = this.harwarePosition.hardwarePosition;
    // console.log('DAWD: ', {
    // customerId: this.selectedCustomer.customerId,
    // deviceTypeId: this.deviceType.deviceTypeId,
    // ...{
    // hardwareId
    // },
    // ...{
    // hardwarePosition
    // }
    // });
    // this.deviceController.getDeviceDetailsBySearchCriteriaUsingPOST({
    // // customerId: 2,
    // customerId: this.selectedCustomer.customerId,
    // deviceTypeId: this.deviceType.deviceTypeId,
    // ...{
    // hardwareId
    // },
    // ...{
    // hardwarePosition
    // }
    // }).subscribe(d => {
    // this.content = d.content;
    // console.log('DataSource: ', d);
    // this.PAGES = d.totalPages,
    // this.PER_PAGE = d.size,
    // this.dataSource = new MatTableDataSource<any>(d.content);
    // if (auto === true) {
    // this.devicesForFilter = d.content;
    // this.preExitendDevices = this.preExitendDevices.map(d => Object({ ...d, completed: true,isChecked : true}));
    // this.selectedDevices = this.preExitendDevices;
    // if(this.selectedDevices.length){
    // this.deviceSelectCheck = true;
    // }else{
    // this.deviceSelectCheck = false;
    // }
    // this.preExitendDevices = PaginationComponent.processPages(this.preExitendDevices, this.PAGES, this.PER_PAGE)
    // this.PAGES = this.preExitendDevices.length;

    // console.log("PRE: ", this.preExitendDevices);
    // this.dataSource.data = _.merge(this.dataSource.data, this.preExitendDevices);
    // console.log('After: ', this.dataSource.data);
    // // this.dataSource.data.forEach(t => {
    // // if (this.selectedDevicesId.includes(t.logicalDeviceId)) {
    // // t.completed = true;
    // // } else {
    // // t.completed = false;
    // // }
    // // return t;
    // // });
    // }
    // });
    // }

  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    const paginatedContent = PaginationComponent.processPages(this.dataSource.data, this.PAGES, this.PER_PAGE);
    this.dataSource.data = paginatedContent;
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
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    });

    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight
      });

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });

      // Create an instance of the drawing manager and set drawing mode.
      this.drawingManager = new AtlasDrawingTools.drawing.DrawingManager(this.map, {
        toolbar: new AtlasDrawingTools.control.DrawingToolbar({
          position: 'top-right',
          style: 'light',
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
    console.log("preExitendDevices in map", this.devicesForFilter);
    const responseData = [...this.devicesForFilter];
    const response = {};
    if (responseData && (responseData.length > 0)) {
      this.page.totalElements = 50; // fallback count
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
      },
      textOptions: {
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
  // const source = this.drawingManager.getSource().toJson();
  // console.log(source.features);
  // if (source.features.length > 0) {
  // const data = source.features[source.features.length - 1];
  // console.log(data);

  // if (data.geometry.coordinates) {
  // this.filterCriteria.$and[1].location.lat = Number(data.geometry.coordinates[1]);
  // this.filterCriteria.$and[1].location.long = Number(data.geometry.coordinates[0]);
  // }
  // if (data.properties.radius) {
  // this.filterCriteria.$and[1].location.radius = data.properties.radius;
  // }
  // console.log(this.filterCriteria);
  // // this.getVehiclesByGeofence();
  // } else {
  // // this.snackBarService.openSnackBar('Please select geo-fence in the map', 'error');
  // }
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

  onClear(isIdle?: boolean) {
    // code to clear drawn shapes
    if (this.drawingManager) {
      // if (isIdle) {
      // this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
      // } else {
      // this.drawingManager.setOptions({ mode: AtlasDrawingTools.drawing.DrawingMode.drawCircle });
      // }
      this.drawingManager.setOptions({
        mode: AtlasDrawingTools.drawing.DrawingMode.idle
      });
      this.drawingManager.getSource().clear();
    }
  }

  onResized(event) {
    this.map.resize();
  }
  selectedTab(tab) {
    this.activeTab = tab;
    if (this.activeTab == this.SELECT_DEVICES) {
      this.contentOptions.createBtn = this.SAVE_GROUP
      setTimeout(() => {
        this.checkPageValidation();
      }, 500);
    } else {
      this.contentOptions.createBtn = this.NEXT;
      this.contentOptions.isDisabled = false;
    }
  }

  checkPageValidation() {
    if (this.editDeviceForm.valid && this.selectedDevices.length > 0) {
      this.isDisabled = false;
    }
    else {
      this.isDisabled = true;
    }
    this.contentOptions.isDisabled = this.isDisabled;
  }

  selectedDevices: any = [];
  deviceSelectCheck: boolean = false;
  // onSelectDevice(device) {
  //   console.log("device", device)
  //   console.log("this.selectedDevices.filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)
  //   if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId === device.deviceId)) {
  //     this.selectedDevices = this.selectedDevices.filter(e => e.deviceId !== device.deviceId);
  //   } else if (this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length) {
  //     this.selectedDevices = this.selectedDevices.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } });
  //     console.log("device removed", this.selectedDevices)

  //   } else {
  //     this.selectedDevices.push(device)
  //     console.log("device added", this.selectedDevices)

  //   }
  //   this.selectedDevicesForFilter = this.selectedDevices;
  //   this.filteredSelectedDevices = this.selectedDevices;
  //   if (this.selectedDevices.length) {
  //     this.deviceSelectCheck = true;
  //   } else {
  //     this.deviceSelectCheck = false;
  //   }
  // }

  onSelectDevice(device) {
    console.log("device", device)
    console.log("this.selectedDevices.filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length)

    if (this.selectedDevices.length && this.selectedDevices.some(e => e.deviceId === device.deviceId)) {
      this.selectedDevices = this.selectedDevices.filter(e => e.deviceId !== device.deviceId);
      // this.isDisabled = false;
    }
    else if (this.selectedDevices.filter((x: any) => { if (x.deviceId === device.deviceId) { return x } }).length) {
      this.selectedDevices = this.selectedDevices.filter((x: any) => { if (x.deviceId !== device.deviceId) { return x } });
      console.log("device removed", this.selectedDevices)

    } else {
      this.selectedDevices.push(device)
      console.log("device added", this.selectedDevices)

      console.log("device added length", this.selectedDevices.length)

    }
    this.selectedDevicesForFilter = this.selectedDevices;
    //this.selectedDevicesView  = this.selectedDevices;
    this.devicesForFilter.forEach(k => {
      let ispresent = this.selectedDevices.find(p => p.deviceId == k.deviceId);
      if (ispresent) { k.isChecked = true } else { k.isChecked = false }
    });
    this.preExitendDevices = PaginationComponent.processPages(this.devicesForFilter, this.PAGES, this.PER_PAGE)
    this.devices = [...this.preExitendDevices];
    //this.checkPageValidation();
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
    //this.checkPageValidation();
    this.checkPageValidation();
  }

  resetFilter() {
    this.filterCriteriaForDevices.selectedConnectionStatus = "";
    this.filterCriteriaForDevices.selectedFaultsStatus = "";
    this.filterCriteriaForDevices.selectedOperationalStatus = "";
    // this.filterCriteriaForDevices.deviceTypeId = "";
    // this.selectedDeviceType = "";
    this.selectedConnectionStatus = undefined;
    this.selectedFaultsStatus = undefined;
    this.selectedOperationalStatus = undefined;
    this.faultSelectionType = undefined;
    this.filterCriteriaForDevices.location = {};
    //this.elDeviceType.resetLabel();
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
    this.currentSelectedFilter = 'deviceType';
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
    this.searchDevices();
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

  devices: any = [];
  devicesForFilter: any = [];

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
    this.currentSelectedFilter = 'busId';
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
    this.searchDevices();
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
      if (response.gateArray && response.gateArray.length) {
        response.gateArray = response.gateArray.filter(item => {
          return item.arrayName !== null
        })
      }


      switch (this.currentSelectedFilter) {
        case 'deviceType': this.agencies = response.agencies;
          this.setFilterDropDows(response);
          break;
        case 'fault': this.agencies = response.agencies;
          this.setFilterDropDows(response);
          break;
        case 'operation': this.agencies = response.agencies;
          this.setFilterDropDows(response);
          break;
        case 'connection': this.agencies = response.agencies;
          this.setFilterDropDows(response);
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
          this.faultsList = [...response.activeFaultCodes];
          this.subStation = response.subStation;
          this.gateArray = response.gateArray;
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
  private setFilterDropDows(response: any) {
    this.operators = response.operators;
    this.facilities = response.facilities;
    this.stations = response.station;
    this.subStation = response.subStation;
    this.gateArray = response.gateArray;
    this.faultsList = [...response.activeFaultCodes];
    if (response.positionName) {
      this.stationDevicePositions = response.positionName.map(item => {
        if (item) {
          return { key: item };
        }
      });
    }
    if (response.vehicleId) {
      this.busIds = response.vehicleId.map(item => {
        if (item) {
          return { busId: item };
        }
      });
    }
    if (response.devicePositions) {

      this.devicePositions = response.devicePositions.map(item => {
        if (item) {
          return { key: item };
        }
      });
    }
    if (response.arrayPosition) {
      this.arrayPositions = response.arrayPosition.map(item => {
        if (item) {
          return { key: item };
        }
      });
    }
  }

  getBusIds(filter) {
    this.deviceController.getDeviceWithBusPositionUsingPOST(filter).subscribe((response: any) => {
      this.busIds = response.vehicleId.map(item => {
        return { busId: item }
      });
      // this.getBusPositions(this.selectedBusIds, true);
      this.devicePositions = response.vehicleId.map(item => {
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
        const arr = this.busIds.filter(el => el.busId === parseInt(item));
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
          this.selectedDevicesView.forEach(item => {
            // const isExist = this.objectExists('deviceId', item.deviceId, this.selectedDevices);
            if (item.isChecked) {
              item.isChecked = true;
              arr.push(item);
            }
          });
          arr.forEach(item => {
            // item.isChecked = true;
            this.onSelectDevice(item);
          });
        }
        let selDevices = []
        this.selectedDevices.forEach(el => {
          selDevices = devicesForfilter.map((x => { if (el.deviceId === x.deviceId) { x.isChecked = true; } return x; }))
        });

        console.log("selDevices>>>>>>>>>", selDevices)

        this.preExitendDevices = devicesForfilter;
        this.devicesForFilter = devicesForfilter;
        this.devicesFound = this.devicesForFilter.length;
        this.preExitendDevices = PaginationComponent.processPages(this.preExitendDevices, this.PAGES, this.PER_PAGE)
        this.devices = [...this.preExitendDevices]
        this.PAGES = this.preExitendDevices.length;
        this.CURR_PAGE = 1;
        //this.selectedDevices = this.devices;
        console.log("search devices", this.preExitendDevices);

      })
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
  // deviceTypes: any = []
  // getDeviceTypes() {
  //   this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
  //     this.selectedCustomerId = data.customerId;
  //     if (this.selectedCustomerId) {
  //       this.deviceTypeControllerService.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((x: any) => {
  //         this.deviceTypes = x.content;
  //         console.log("deviceTypes", this.deviceTypes);
  //       });
  //     }
  //   });
  // }

  getActiveFaults() {
    // this.deviceController.getActiveFaultsUsingGET().subscribe((x: any) => {
    //   this.faultsList = x.content;
    // })
  }

  conStateChange(type: string, data: any) {
    // this.selectedConnectionStatus = data.value;
    this.changeRadioButton(data.value, type);
  }

  showBusFilters() {
    if (!this.selectedDeviceGroup || this.selectedDeviceGroup.deviceTypeName === 'Bus Validator_v2') {
      return true;
    }
  }
  showTvmGateFilters() {
    if (this.selectedDeviceGroup && (this.selectedDeviceGroup.deviceTypeName === 'Reversible Gate Barrier' || this.selectedDeviceGroup.deviceTypeName === 'Ticket Vending Machine')) {
      return true;
    }
  }
}

