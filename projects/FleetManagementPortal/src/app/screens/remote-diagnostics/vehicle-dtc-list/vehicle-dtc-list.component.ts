import { Component, OnInit, ViewChild, OnDestroy, ElementRef, AfterViewChecked } from '@angular/core';
import { ColumnMode, SelectionType, DatatableComponent } from '@swimlane/ngx-datatable';
import { AssetFaultDto, TriggerUpdateServiceForVehicleService,
         CurrentStatusOfUpdateForVehicleService, VehiclesUpdateDataService, AssetSummaryResourceService,
         TblFaultResourceService, ResetFaultResourceService} from 'api-lib';
import { Subscription } from 'rxjs';
import { ErrorHandlingService, SnackBarService, TimeZoneService, Page, CryptoServiceService, SignalRService } from 'common-lib';
import { Router } from '@angular/router';
import { MatProgressButtonOptions } from 'mat-progress-buttons';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { AuthenticationService } from 'authentication-lib';

@Component({
  selector: 'app-vehicle-dtc-list',
  templateUrl: './vehicle-dtc-list.component.html',
  styleUrls: ['./vehicle-dtc-list.component.scss']
})
export class VehicleDtcListComponent implements OnInit, OnDestroy, AfterViewChecked {
  selectedDTCLength = 0;
  previousSelectedDTC = [];
  page = new Page();
  temp = [];
  rows: AssetFaultDto[] = [];
  selected = [];
  selectedDTC = [];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  isLoading = false;
  vehicleListSubscription: Subscription;
  vehicleListByRegionSubscription: Subscription;
  noVehiclesAvailable = false;
  isMultipleVehicleSelection = false;
  currentSortProperty = '';
  currentSortDirection = '';
  selectAllOnPage = [];
  regionsList: any = {};
  filterArray: any[];
  selectedRegionData: any = {};
  isRegionSelected = false;
  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild('wrapper', { static: true }) wrapper: ElementRef;
  @ViewChild('tooltip', { static: false }) tooltip: NgbTooltip;
  lastWrapperWidth = 0;
  // Paginator Inputs
  pageSizeOptions: number[] = [5, 10, 25, 50];
  spinnerButtonOptionsList: MatProgressButtonOptions[] = [];
  faultListByComponent: any = {};
  public vehicleUpdateList: any = {};
  vehicleupdating: boolean;
  public initialStatus = 'UPDATE_AVAILABLE';
  public intermediateState = [
    'UPDATE_INITIATED',
    'KDMC_ALERT_USER_ACCEPT_DOWNLOAD',
    'KDMC_ALERT_USER_NO_RESPONSE_ON_DOWNLOAD',
    'KDMC_ALERT_INVALID_UPDATE_PACKAGE',
    'KDMC_ALERT_INVALID_MANIFEST',
    'KDMC_ALERT_DD_SCHEMA_MISMATCH',
    'KDMC_ALERT_UPDATE_PACKAGE_MISSING',
    'KDMC_ALERT_FAILED_PACKAGE_VALIDATION',
    'KDMC_ALERT_USER_ACCEPT_UPDATE',
    'KDMC_ALERT_ECU_QUERY_STARTED',
    'KDMC_ALERT_ECU_QUERY_SUCCEEDED',
    'KDMC_ALERT_ECU_FLASH_STARTED',
    'KDMC_ALERT_ECU_FLASH_SUCCEEDED',

    'update-initiated',
    'User Accepted Download',
    'User Accepted Update',
    'Invalid Update Package',
    'Invalid Manifest',
    'DD Schema Mismatch',
    'Update Package Missing',
    'ECU Inital Check Started',
    'ECU Inital Check Completed',
    'ECU Flashing Started',
    'ECU Flashing Completed',

    'No Response From User on Download',
    'Package Validation Failed'
  ];
  public successStates = [
    'Update Successful',
    'KDMC_ALERT_HOST_MODULE_FLASH_SUCCEEDED'
  ];
  public failedStates = [
    'Update Failed',
    'Update Cancelled',
    'User Cancelled Download',
    'User Cancelled Update',

    'KDMC_ALERT_USER_CANCEL_DOWNLOAD',
    'KDMC_ALERT_USER_CANCEL_OPERATION',
    'KDMC_ALERT_FIRMWARE_UPDATE_FAILED',
    'UPDATE_CANCELLED'
  ];
  getVehicleStatusSubscription: Subscription;
  otaStatusCheckInterval: any;
  onCurrentPage = true;
  public popupVehicleIndex: number;
  vehicleDetailsByDTCId = {};

  isUpdateAvailable = false;
  infoCardOpen = false;
  infocardVehicle: any = {};
  updateInProgress = {};
  updateHistory = {};
  updateHistoryInterval: NodeJS.Timer;
  isResetInitiated = false;
  isUpdateInitiated = {};
  updateStartDate = {};
  updateEndDate = {};
  allVehiclesCount: any = 0;
  faultVehiclesCount: any = 0;
  maintenanceVehiclesCount: any = 0;
  isFirstExpansionPanelOpened = true;
  isSecondExpansionPanelOpened = false;
  isThirdExpansionPanelOpened = false;
  theme: any;
  regionsData: any;

  /**
   * Triggered resize event to fill the empty space on right side of table. i.e. resize table to take available space on sidebar toggle.
   */
  ngAfterViewChecked() {
    if (this.wrapper.nativeElement.clientWidth !== this.lastWrapperWidth) {
      this.lastWrapperWidth = this.wrapper.nativeElement.clientWidth;
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  constructor(
              private tblFaultResourceService: TblFaultResourceService,
              private resetFaultResourceService: ResetFaultResourceService,
              public snackBarService: SnackBarService,
              private triggerUpdateServiceForVehicleService: TriggerUpdateServiceForVehicleService,
              public signalRService: SignalRService,
              private authService: AuthenticationService,
              private currentStatusOfUpdateForVehicleService: CurrentStatusOfUpdateForVehicleService,
              private assetSummaryResourceService: AssetSummaryResourceService,
              private cryptoService: CryptoServiceService, private vehiclesUpdateDataService: VehiclesUpdateDataService,
              private timeZoneService: TimeZoneService, private errorHandlingService: ErrorHandlingService, private router: Router) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;

    // initialized page parameters to some default values
    this.page.page = 0;
    this.page.size = 5;
    this.page.totalElements = 10;
    this.otaStatusCheckInterval = cryptoService.decryptData(localStorage.getItem('config')).otaStatusCheckInterval;
  }

  ngOnInit() {
    this.setPage({ offset: 0 }); // function call to get the table data
    this.getRegions(); // function call to get the region data
    // this.getUpdateHistory();

    this.signalRService.statusChange.subscribe((data) => {
      console.log('observable', data);
      if (data === 'reconnected') {
        if (this.infocardVehicle['vehicle_id'] && this.infocardVehicle['package_id']) {
          this.getUpdateHistoryWithoutInterval(this.infocardVehicle['vehicle_id'], this.infocardVehicle['package_id']);
        }
      } else {
        this.setVehicleUpdateStatusWebhook();
      }
    });

    this.signalRService.startConnection();
    this.signalRService.addTransferChartDataListener();
    this.getVehicleStatesCount();
  }
  /**
   * Pages event captured from lib-custom-paginater from common library
   * @param event
   */
  pageEvent(event) {
    this.page.page = event.pageIndex;
    this.page.size = event.pageSize;
    this.setPage({ offset: this.page.page });
  }
  /**
   * Gets regions from resions.json file in assets folder
   */
  getRegions() {
    if (localStorage.getItem('regionsData') !== null) {
      this.regionsData = this.cryptoService.decryptData(localStorage.getItem('regionsData'));
      console.log('regionsData from local storage', this.regionsData);
      this.setRegions();
    } else {
      const langKey = this.authService.userDTO.langKey;
      // const langKey = 'IN-EN'; // Temporarily hard coded this value
      this.authService.getUserRegions(langKey).subscribe(data => {
        this.regionsData = data;
        console.log('regionsData from service', this.regionsData);
        localStorage.setItem('regionsData', this.cryptoService.encryptData(data));
        this.setRegions();
      }, (error) => {
        console.log(error);
        this.authService.getDefaultUserRegions().subscribe(data => {
          this.regionsData = data;
          console.log('regionsData from service', this.regionsData);
          localStorage.setItem('regionsData', this.cryptoService.encryptData(data));
          this.setRegions();
        });
      });
    }
  }

  setRegions() {
    if (this.regionsData) {
        this.regionsList = this.regionsData.regions;
        this.filterArray = Object.keys(this.regionsList);
    }
  }
  /**
   * Populate the table with new data based on the page number
   * @param page The page to select
   */
  setPage(pageInfo) {
    this.page.page = pageInfo.offset;
    if (this.currentSortProperty !== '' && this.currentSortDirection !== '') {
      if (this.isRegionSelected === true) {
        this.getVehiclesWithActiveDTCByRegion([this.currentSortProperty, this.currentSortDirection]);
      } else {
        this.getVehiclesWithActiveDTC([this.currentSortProperty, this.currentSortDirection]);
      }
    } else {
      if (this.isRegionSelected === true) {
        this.getVehiclesWithActiveDTCByRegion(null);
      } else {
        this.getVehiclesWithActiveDTC(null);
      }
    }
  }
  /**
   * Gets vehicles with active dtc
   * @param sort 
   */
  getVehiclesWithActiveDTC(sort: any) {
    this.isLoading = true;
    this.vehicleListSubscription = this.tblFaultResourceService.getAllActiveFaultByAssetUsingGET
    (this.page.page, this.page.size, sort, null, 'response').subscribe((response) => {
        this.setTableData(response);
      }, (error) => {
        this.rows = [];
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
      });
  }
  /**
   * Gets vehicles with active dtc by region
   * @param sort 
   */
  getVehiclesWithActiveDTCByRegion(sort: string[]) {
    this.isLoading = true;
    this.vehicleListByRegionSubscription = this.tblFaultResourceService.
        getFaultByAreaUsingGET(this.selectedRegionData.latitude, this.selectedRegionData.longitude, this.selectedRegionData.radius,
                                     this.page.page, this.page.size, sort, 'response')
      .subscribe((response) => {
        this.setTableData(response);
      }, (error) => {
        this.rows = [];
        if (error.error.message) {
          error.error.message = 'No data found';
        }
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
        this.isLoading = false;
      });
  }
  /**
   * Sets table data
   * @param response 
   */
  setTableData(response) {
    const responseData = response.body;
    if (responseData && (responseData.length > 0)) {
      // fetch the X-Total-Count header from response headers since we don't get this total record count in response body
      if (response.headers && response.headers.get('X-Total-Count')) {
        this.page.totalElements = +response.headers.get('X-Total-Count');
      } else {
        this.page.totalElements = 50; // fallback count
      }
      // cache our list
      this.temp = [...responseData]; // populated temp array for search functionality
      this.rows = responseData;
      this.faultListByComponent = {};
      this.selectedDTC.splice(0, this.selectedDTC.length);
      this.selectedDTC = [...this.selectedDTC];
      this.selectedDTCLength = 0;
      this.previousSelectedDTC.length = 0;
      this.closePopup();
      this.registerSpinnerButton(this.rows); // register button animation for DTC reset buttons
    } else {
      this.rows = [];
      this.noVehiclesAvailable = true;
    }
    this.isLoading = false;
  }

  ngOnDestroy() {
    this.onCurrentPage = false;
    if (this.vehicleListSubscription) {
      this.vehicleListSubscription.unsubscribe();
    }
    if (this.vehicleListByRegionSubscription) {
      this.vehicleListByRegionSubscription.unsubscribe();
    }
    if (this.getVehicleStatusSubscription) {
      this.getVehicleStatusSubscription.unsubscribe();
    }
    if (this.updateHistoryInterval) {
      clearInterval(this.updateHistoryInterval);
    }
    this.signalRService.stopConnection();
  }
  /**
   * Gets id for rowIdentity
   * @param row specifies each row in table
   */
  getId(row) {
    return row.assetId;
  }
  /**
   * Determines whether checkbox is checked
   */
  onSelect({ selected }) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;
    // empty the selected array and fill with new selection
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);

    // function call to select nested rows
    this.selectDTCs();
    // check whether more than 1 row is checked and enable the batch processing tasks
    if (this.selected.length > 1) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }
  /**
   * Navigates to location tracking page on click of specific location icon in particular row
   * @param row 
   */
  navigateToMaps(row: any, throughPopup?) {
    let registrationNumber;
    let vehicleId;
    let vehicleStatus;

    if (throughPopup) {
      registrationNumber = row.registration_no;
      vehicleId = row.vehicle_id;
      vehicleStatus = row.vehicleStatus;
    } else {
      registrationNumber = row.registrationNo;
      vehicleId = row.assetId;
      vehicleStatus = row.isActive;
    }

    if (registrationNumber !== null) {
      const vehicleIds = [vehicleId.toString()];
      const regNos = [registrationNumber.toString()];
      const vinNos = [row.vin.toString()];
      const isActive = [vehicleStatus];
      // this.router.navigate(['screens/remote-diagnostic/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos } });
      // const url = this.router.serializeUrl(this.router.createUrlTree(['screens/remote-diagnostic/vehicle-tracking'],
      //             { queryParams: { vehicleIds, regNos, vinNos, isActive } }));

      // storing queryParams data in local storage here only since page is opening in new tab
      localStorage.setItem('historyStateData', this.cryptoService.encryptData({ vehicleIds, regNos, vinNos, isActive }));
      const url = this.router.serializeUrl(this.router.createUrlTree(['screens/remote-diagnostic/vehicle-tracking']));
      const baseUrl = window.location.href.replace(this.router.url, '');
      window.open(baseUrl + url, '_blank');
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Number not available', 'error');
    }
  }
  /**
   * Navigates to location tracking page when multiple checkboxes are clicked
   */
  navigateToMapsOnCheckboxClick() {
    if (this.selected.length === 0) {
      this.snackBarService.openSnackBar('Please select vehicles', 'error');
      return;
    }
    const selectedVehicleIds = [];
    const selectedVehicleRegNos = [];
    const selectedVehicleVinNos = [];
    const selectedIsActiveStatus = [];
    this.selected.forEach((element) => {
      if (element.registrationNo !== null) {
        selectedVehicleIds.push(element.assetId.toString());
        selectedVehicleRegNos.push(element.registrationNo.toString());
        selectedVehicleVinNos.push(element.vin.toString());
        selectedIsActiveStatus.push(element.isActive);
      }
    });
    if (selectedVehicleRegNos.length !== 0) {
      const vehicleIds = selectedVehicleIds;
      const regNos = selectedVehicleRegNos;
      const vinNos = selectedVehicleVinNos;
      const isActive = selectedIsActiveStatus;
      // this.router.navigate(['screens/remote-diagnostic/vehicle-tracking'], { queryParams: { vehicleIds, regNos, vinNos, isActive } });
      // const url = this.router.serializeUrl(this.router.createUrlTree(['screens/remote-diagnostic/vehicle-tracking'],
      //             { queryParams: { vehicleIds, regNos, vinNos, isActive } }));

      // storing queryParams data in local storage here only since page is opening in new tab
      localStorage.setItem('historyStateData', this.cryptoService.encryptData({ vehicleIds, regNos, vinNos, isActive }));
      const url = this.router.serializeUrl(this.router.createUrlTree(['screens/remote-diagnostic/vehicle-tracking']));
      const baseUrl = window.location.href.replace(this.router.url, '');
      window.open(baseUrl + url, '_blank');
    } else {
      this.snackBarService.openSnackBar('Vehicle Registration Numbers not available', 'error');
    }
  }
  /**
   * Function for filtering the search value
   */
  updateFilter(event) {
    const val = event.target.value.toLowerCase();

    // filter our data
    const temp = this.temp.filter((d) => {
      return d.registrationNo.toLowerCase().indexOf(val) !== -1 || !val;
    });

    // update the rows
    this.rows = temp;
    // Whenever the filter changes, always go back to the first page
    this.table.offset = 0;
  }
  /**
   * Function called when sort button clicked
   * @param event 
   */
  onSort(event) {
    // Make sure we are no longer selecting all
    this.selectAllOnPage[this.page.page] = false;

    const sort = event.sorts[0];
    this.currentSortProperty = sort.prop;
    this.currentSortDirection = sort.dir;
    // to keep the current page selected after sorting
    this.table.bodyComponent.updateOffsetY(this.page.page);
    this.table.offset = this.page.page;

    this.setPage({ offset: this.page.page });
  }
  
  /**
   * Determines whether detail toggle on
   */
  onDetailToggle(event) {
    // console.log('Detail Toggled', event);
  }
  /**
   * Converts timestamp to readable date
   * @param timestamp
   * @returns  date
   */
  convertTimestampToDate(timestamp) {
    if (timestamp === null) {
      return '-';
    }
    try {
      const time = timestamp.split('T');
      const date = this.timeZoneService.UTCtoLocalTimeZoneCustomString(time[0] + ' ' + time[1]);
      return date;
    } catch (ex) {
      return timestamp;
    }
  }
  /**
   * Function call when checkbox in the table header is selected i.e. selected all the records on current page
   * @param event
   */
  selectAll(event) {
    if (!this.selectAllOnPage[this.page.page]) {
      // Unselect all so we dont get duplicates.
      if (this.selected.length > 0) {
        this.rows.forEach((element) => {
          this.selected = this.selected.filter((selected) => selected.assetId !== element.assetId);
        });
      }
      // Select all again
      this.selected.push(...this.rows);
      this.rows = [...this.rows];
      this.selectAllOnPage[this.page.page] = true;
    } else {
      // Unselect all
      this.rows.forEach((element) => {
        this.selected = this.selected.filter((selected) => selected.assetId !== element.assetId);
      });
      this.selectAllOnPage[this.page.page] = false;
    }

    // function call to select nested rows
    this.selectDTCs();

    if (this.selected.length > 1) {
      this.isMultipleVehicleSelection = true;
    } else {
      this.isMultipleVehicleSelection = false;
    }
  }
  /**
   * Function called on region change
   */
  onRegionChange(event) {
    if (event.isUserInput) {
      if (this.vehicleListByRegionSubscription) {
        this.vehicleListByRegionSubscription.unsubscribe();
      }
      if (event.source.value !== undefined) {
        this.isRegionSelected = true;
        this.selectedRegionData = this.regionsList[event.source.value];
      } else {
        this.isRegionSelected = false;
      }
      this.setPage({ offset: 0 }); // Reseting page to 0 since region is changed
    }
  }
  /**
   * Function called when dtc row is selected
   */
  onSelectDTC({ selected }) {
    this.closePopup();
    if (this.selectedDTC.length < this.selectedDTCLength) {
      const diffArray = this.arrayDiffByKey('faultId', this.selectedDTC, this.previousSelectedDTC);
      this.selectedDTC = this.selectedDTC.filter((element) => element.component !== diffArray[0].component ||
      this.vehicleDetailsByDTCId[element.faultId]['vehicleId'] !== this.vehicleDetailsByDTCId[diffArray[0].faultId]['vehicleId']);
    } else {
      this.selectedDTC.forEach((element, index) => {
        const vehicleId = this.vehicleDetailsByDTCId[element.faultId]['vehicleId'];

        if (element.component && this.faultListByComponent[vehicleId][element.component]) {
          this.faultListByComponent[vehicleId][element.component].forEach((obj) => {
            const ind = this.selectedDTC.findIndex((e) => e.faultId === obj.faultId);
            if (ind === -1) {
              this.selectedDTC.push(obj);
              this.snackBarService.openSnackBar('Multiple faults has been selected', 'success');
            }
          });
        }
      });
    }
    this.selectedDTCLength = this.selectedDTC.length;
    this.previousSelectedDTC.length = 0;
    this.selectedDTC.forEach((element) => {
      this.previousSelectedDTC.push(element);
    });
    // this.selectedDTC.splice(0, this.selectedDTC.length);
    // this.selectedDTC.push(...selected);
    // this.selectedDTC = [...this.selectedDTC];
    // console.log(this.selectedDTC);
  }

  arrayDiffByKey(key, ...arrays) {
    return [].concat(...arrays.map( (arr, i) => {
        const others = arrays.slice(0);
        others.splice(i, 1);
        const unique = [...new Set([].concat(...others))];
        return arr.filter( x =>
            !unique.some(y => x[key] === y[key])
        );
    }));
  }

  /**
   * Function to Select dtc rows
   */
  selectDTCs() {
    this.selectedDTC.splice(0, this.selectedDTC.length);
    this.selectedDTC = [...this.selectedDTC];

    this.selected.forEach((element) => {
      element.faultList.forEach((dtc) => {
        this.selectedDTC.push(dtc);
      });
      this.selectedDTC = [...this.selectedDTC];
    });
    this.selectedDTCLength = this.selectedDTC.length;
    this.previousSelectedDTC.length = 0;
    this.selectedDTC.forEach((element) => {
      this.previousSelectedDTC.push(element);
    });
  }
  /**
   * Function to create DTC Id List to Reset
   * @param [row]
   */
  resetDtc(row?: any) {
    let dtcListToReset = [];

    if (row !== undefined) {
      // when row reset button is clicked
      if (this.selectedDTC.length === 0) {
        row.faultList.forEach((dtcObj) => {
          const dtcId = this.createDtcIdList(dtcObj);
          if (dtcId !== null) {
            dtcListToReset.push(dtcId);
          }
        });
      } else {
        this.selectedDTC.forEach((selected) => {
          const filteredArray = row.faultList.filter((dtc) => dtc.faultId === selected.faultId);
          if (filteredArray.length > 0) {
            const dtcObj = filteredArray[0];
            const dtcId = this.createDtcIdList(dtcObj);
            if (dtcId !== null) {
              dtcListToReset.push(dtcId);
            }
          }
        });
      }
    } else {
      // when header reset button is clicked
      if (this.selectedDTC.length === 0) {
        this.snackBarService.openSnackBar('Please select DTC to reset', 'error');
        return;
      }
      this.selectedDTC.forEach((dtcObj) => {
        const dtcId = this.createDtcIdList(dtcObj);
        if (dtcId !== null) {
          dtcListToReset.push(dtcId);
        }
      });
    }
    if (dtcListToReset.length === 0) {
      this.snackBarService.openSnackBar('No Active DTC to reset', 'error');
    } else {
      this.resetDtcApiCall(dtcListToReset);
    }
  }
  /**
   * Creates dtc id list
   * @param dtcObj
   * @returns  dtc id array
   */
  createDtcIdList(dtcObj: any) {
    let dtcIdToReset = null;
    if (dtcObj['status'].toLowerCase() === 'active') {
      dtcIdToReset = dtcObj['faultId'];
    }
    return dtcIdToReset;
  }
  /**
   * Resets dtc api call function
   * @param dtcIds
   */
  resetDtcApiCall(dtcIds: number[], component?: string): void {
    this.isResetInitiated = true;
    this.closePopup();
    if (component !== undefined) {
      const vehicleId = this.vehicleDetailsByDTCId[dtcIds[0]]['vehicleId'];

      if (this.faultListByComponent[vehicleId][component]) {
        dtcIds = [];
        this.faultListByComponent[vehicleId][component].forEach((obj) => {
          dtcIds.push(obj.faultId);
        });
      }
    }
    // activate spinner on reset dtc buttons
    dtcIds.forEach((dtcId) => {
      this.spinnerButtonOptionsList[dtcId].active = true;
    });

    this.resetFaultResourceService.resetFaultsByLevelUsingPUT(dtcIds, 'fault')
      .subscribe((response) => {
        if (response) {
          // Deactivate spinner on reset dtc buttons
          dtcIds.forEach((dtcId) => {
            this.spinnerButtonOptionsList[dtcId].active = false;
          });
          this.snackBarService.openSnackBar('Reset Initiated Successfully', 'success');
          // Unselect all rows
          this.rows.forEach((element) => {
            this.selected = this.selected.filter((selected) => selected.assetId !== element.assetId);
          });
          this.selectAllOnPage[this.page.page] = false;
          // Unselect all DTCs
          this.selectedDTC.splice(0, this.selectedDTC.length);
          this.selectedDTC = [...this.selectedDTC];

          this.selectedDTCLength = 0;
          this.previousSelectedDTC.length = 0;
          this.isResetInitiated = false;

          this.setPage({ offset: this.page.page }); // Refreshing table to get updated status
        }
      }, (error) => {
        this.isResetInitiated = false;
        // Deactivate spinner on reset dtc buttons
        dtcIds.forEach((dtcId) => {
          this.spinnerButtonOptionsList[dtcId].active = false;
        });
        this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
      });
  }
  /**
   * Registers spinner button
   */
  registerSpinnerButton(rows) {
    rows.forEach((row) => {
      row.faultList.forEach((dtcObj) => {
        this.vehicleDetailsByDTCId[dtcObj.faultId] = {'vehicleId': row.assetId, 'registrationNo': row.registrationNo,
                                                      'vin': row.vin, 'status': row.isActive};
        this.setSpinnerButtonOptions(dtcObj.faultId);

        if (dtcObj.component && dtcObj.component.toLowerCase() !== 'system') {
          if (this.faultListByComponent[row.assetId] === undefined) {
            this.faultListByComponent[row.assetId] = {};
          }
          if (dtcObj.component in this.faultListByComponent[row.assetId]) {
            this.faultListByComponent[row.assetId][dtcObj.component].push(dtcObj);
          } else {
            this.faultListByComponent[row.assetId][dtcObj.component] = [dtcObj];
          }
        }
      });
    });
    console.log(this.faultListByComponent);
  }
  /**
   * Sets spinner button options
   * @param dtcId
   */
  setSpinnerButtonOptions(dtcId) {
    this.spinnerButtonOptionsList[dtcId] = {
      active: false,
      text: '',
      spinnerSize: 18,
      flat: true,
      stroked: false,
      buttonColor: 'primary',
      spinnerColor: 'accent',
      fullWidth: false,
      disabled: false,
      mode: 'indeterminate',
      customClass: 'spinner-btn-svg',
      buttonIcon: {
        svgIcon: 'resetIcon',
        customClass: 'spinner-icon-svg'
      }
    };
  }

  toggleWithDtcId(tooltip, faultId, component) {
    tooltip.open({faultId, component});
  }

  /**
   * Toggles expand row
   */
  toggleExpandRow(row, expanded) {
    this.closePopup();
    if (expanded === false) {
      this.vehiclesUpdateDataService.getAllVehicleUpdatesWithFilter(row.assetId).subscribe((response: any) => {
        this.isUpdateAvailable = true;
        response.package_id = BigInt(response.package_id);
        this.vehicleUpdateList[row.assetId] = response;
        this.infocardVehicle = response;
        if (this.isUpdateInitiated[row.assetId] === undefined) {
          this.isUpdateInitiated[row.assetId] = false;
        }
        if (response.update_status === this.initialStatus) {
          this.updateInProgress[row.assetId] = false;
          delete this.updateStartDate[row.assetId];
          delete this.updateEndDate[row.assetId];
        } else {
          this.updateInProgress[row.assetId] = true;
          this.getUpdateHistoryWithoutInterval(row.assetId, response.package_id);
        }
        this.table.rowDetail.toggleExpandRow(row);
      },
      (error) => {
        this.isUpdateAvailable = false;
        console.log('error', error);
        this.table.rowDetail.toggleExpandRow(row);
      });
    } else {
      this.table.rowDetail.toggleExpandRow(row);
    }
  }

  onActivate(event) {
    if (event.type === 'click') {
        if (this.isResetInitiated) {
          return;
        }
        if (this.vehicleUpdateList[this.vehicleDetailsByDTCId[event.row.faultId]['vehicleId']] !== undefined) {
          this.infocardVehicle = this.vehicleUpdateList[this.vehicleDetailsByDTCId[event.row.faultId]['vehicleId']];
          this.isUpdateAvailable = true;
        } else {
          this.infocardVehicle = {};
          this.isUpdateAvailable = false;
        }

        this.infocardVehicle['faultCode'] = event.row.faultCode;
        this.infocardVehicle['description'] = event.row.description;
        this.infocardVehicle['dtcStatus'] = event.row.status;
        this.infocardVehicle['vehicleStatus'] = this.vehicleDetailsByDTCId[event.row.faultId]['status'];
        this.infocardVehicle['lastTimestamp'] = event.row.updatedAt;
        if (this.isUpdateAvailable === true) {
          this.isFirstExpansionPanelOpened = true;
        }
        this.infoCardOpen = true;
    }
  }

  onRowClick(event) {
    if (event.type === 'click' && event.cellIndex !== 0 && event.cellIndex !== 1 && event.cellIndex !== 8) {
      if (event.row.assetId) {
        const vehicleId = event.row.assetId;
        this.router.navigate(['screens/remote-diagnostic/vehicle-profile/'], { queryParams: { vehicleId } });
      }
    }
  }
  /**
   * Closes popup
   */
  closePopup() {
    this.infoCardOpen = false;
  }

  /**
   * Updates package, triggers update for a vehicle
   * @param vehicle vehicle for which update needs to be triggered
   */
  updatePackage(vehicle) {
    this.isUpdateInitiated[vehicle.vehicle_id] = true;
    const body: any = {
      package_id: vehicle.package_id.toString(),
      registration_no: vehicle.registration_no,
      vehicle_id: vehicle.vehicle_id,
      vin: vehicle.vin
    };
    this.triggerUpdateServiceForVehicleService.changeUpdateStatus(body).subscribe((response: any) => {
      this.isFirstExpansionPanelOpened = true;
      this.updateInProgress[vehicle.vehicle_id] = true;
      this.isUpdateInitiated[vehicle.vehicle_id] = false;
    },
    (error) => {
      this.updateInProgress[vehicle.vehicle_id] = false;
      this.isUpdateInitiated[vehicle.vehicle_id] = false;
      if (error.status === 400) {
        this.snackBarService.openSnackBar(error.error.detail, 'error');
      } else {
        this.snackBarService.openSnackBar('Unknown Error!', 'error');
      }
    });
  }

  getUpdateHistory() {
    this.updateHistoryInterval = setInterval(() => {
      if (this.infoCardOpen && this.updateInProgress[this.infocardVehicle['vehicle_id']]) {

        this.getVehicleStatusSubscription = this.currentStatusOfUpdateForVehicleService.getUpdateStatusByPkgId
        (this.infocardVehicle['vehicle_id'], this.infocardVehicle['package_id'], 'vehicle_id').subscribe((response: any) => {

          this.updateHistory[this.infocardVehicle['vehicle_id']] = response.status_history;

        },
        (error) => {
          // console.log(error);
        });
      }
    }, 5000);
  }

  getUpdateHistoryWithoutInterval(vehicleId, packageId) {
    // if (this.updateHistory[vehicleId] === undefined || this.updateHistory[vehicleId] === null ) {

      this.getVehicleStatusSubscription = this.currentStatusOfUpdateForVehicleService.getUpdateStatusByPkgId
      (vehicleId, packageId, 'vehicle_id').subscribe((response: any) => {

        this.updateHistory[vehicleId] = response.status_history;

        response.status_history.forEach(element => {
          if (element.update_status === 'UPDATE_INITIATED') {
            this.updateStartDate[vehicleId] = this.timeZoneService.UTCtoLocalTimeZoneCustomFormatString(element.status_on,
                                              'dd.MM.yyyy, hh:mm a');
          }
          if (this.successStates.includes(element.update_status) || this.failedStates.includes(element.update_status)) {
            this.updateEndDate[vehicleId] = this.timeZoneService.UTCtoLocalTimeZoneCustomFormatString(element.status_on,
                                            'dd.MM.yyyy, hh:mm a');
          }
        });
      },
      (error) => {
        // console.log(error);
      });
    // }
  }

  setVehicleUpdateStatusWebhook() {
    this.updateHistory[this.signalRService.data.vehicle_id] = this.signalRService.data.status_history;

    if (this.signalRService.data.update_status !== this.initialStatus) {
      this.updateInProgress[this.signalRService.data.vehicle_id] = true;
    } else {
      this.updateInProgress[this.signalRService.data.vehicle_id] = false;
    }

    this.signalRService.data.status_history.forEach(element => {
      if (element.update_status === 'UPDATE_INITIATED') {
        this.updateStartDate[this.signalRService.data.vehicle_id] =
        this.timeZoneService.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(element.status_on.seconds);
      }
      if (this.successStates.includes(element.update_status) || this.failedStates.includes(element.update_status)) {
        this.updateEndDate[this.signalRService.data.vehicle_id] =
        this.timeZoneService.UTCtoLocalTimeZoneOTAFormatStringFromSeconds(element.status_on.seconds);
      }
    });
  }

  getVehicleStatesCount() {
    this.getVehicleStatesCountFromApi();

    const vehicleStatesCount = this.cryptoService.decryptData(localStorage.getItem('vehicleStatesCount'));
    if (vehicleStatesCount) {
      this.allVehiclesCount = vehicleStatesCount.allVehicleCount;
      this.faultVehiclesCount = vehicleStatesCount.faultsCount;
      this.maintenanceVehiclesCount = vehicleStatesCount.maintenanceCount;
    }
  }
  getVehicleStatesCountFromApi() {
    this.assetSummaryResourceService.getAssetSummaryUsingGET().subscribe((data) => {
      this.allVehiclesCount = data.length;
      this.maintenanceVehiclesCount = data.filter(item => item.warning === true).length;
      this.faultVehiclesCount = data.filter(item => item.faults === true).length;
      });
  }

  toggleFirstExpansionPanel(event: boolean) {
    if (event === true) {
      this.isFirstExpansionPanelOpened = true;
      this.isSecondExpansionPanelOpened = false;
      this.isThirdExpansionPanelOpened = false;
    } else {
      this.isFirstExpansionPanelOpened = false;
    }
  }

  toggleSecondExpansionPanel(event: boolean) {
    if (event === true) {
      this.isSecondExpansionPanelOpened = true;
      this.isFirstExpansionPanelOpened = false;
      this.isThirdExpansionPanelOpened = false;
    } else {
      this.isSecondExpansionPanelOpened = false;
    }
  }

  toggleThirdExpansionPanel(event: boolean) {
    if (event === true) {
      this.isThirdExpansionPanelOpened = true;
      this.isFirstExpansionPanelOpened = false;
      this.isSecondExpansionPanelOpened = false;
    } else {
      this.isThirdExpansionPanelOpened = false;
    }
  }
}
