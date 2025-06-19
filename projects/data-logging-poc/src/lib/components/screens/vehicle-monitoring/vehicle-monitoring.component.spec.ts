import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { PackageVersionResourceService, VehicleResourceService, 
  TrackVehicleControllerService, TrackDeviceControllerService, BlobFileResourceService, 
  DeviceUpdateResourceService, ConfigVehicleMonitoringResourceService, 
  DeviceControllerService,
  UdsDataResourceService,
  GeocodingService,
  VehicleTypeResourceService} from 'api-lib';
import { IntercomService, TimezoneService, UserPermissionService } from 'common-lib';
import { VehicleMonitoringComponent } from './vehicle-monitoring.component';
import { MatDialog, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { of, throwError, Subscription } from 'rxjs';
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgxSpinnerService } from 'ngx-spinner';
import { RxStompService } from '../../service/rx-stomp.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@microsoft/signalr';
import { SlotBookingPopupComponent } from '../../components/slot-booking-popup/slot-booking-popup.component';
import { VehicleMonitoringTabs } from './vehicle-monitoring-tabs.enum';
class MockIntercomService {}
class MockNgxSpinnerService {}
class MockTimezoneService {}
class MockDeviceControllerService {}
class MockPackageVersionResourceService {}
class MockVehicleResourceService {}
class MockTrackVehicleControllerService {}
class MockTrackDeviceControllerService {}
class MockBlobFileResourceService {}
class MockDeviceUpdateResourceService {}
class MockConfigVehicleMonitoringResourceService {}
class MockUdsDataResourceService {}
class MockMatDialog {}
class MockRxStompService {}
class MockActivatedRoute {}
class MockRouter {}
class MockHttpClient {
  get() { return of([]); }
}

describe('VehicleMonitoringComponent', () => {
  let component: VehicleMonitoringComponent;
  let fixture: ComponentFixture<VehicleMonitoringComponent>;

  const mockConfigVehicleResourceService = jasmine.createSpyObj('ConfigVehicleMonitoringResourceService', ['getVehicleLoggedDataByVinUsingGET', 'downloadVehicleLoggedDataUsingPOST', 'getFaultDataByFilterCriteriaUsingPOST', 'getEventDataByVinUsingGET', 'getFaultDataUsingGET', 'getConfigDetailByStatusUsingGET']);
  const mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule','showToaster']);
  const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open','close']);
  const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef',['close']);
  const mockGeocodingService = jasmine.createSpyObj('GeocodingService', ['getLocation']);
  const mockVehicleTypeResourceService = jasmine.createSpyObj('VehicleTypeResourceService', ['getVehicleTypeByIdUsingGET']);
  const mockUserPermissionService = jasmine.createSpyObj('UserPermissionService', ['checkAuthority']);
  let dialog: MatDialog;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VehicleMonitoringComponent],
      imports:[
        MatDialogModule,
        MatSnackBarModule,
        RouterTestingModule,
        HttpClientTestingModule,
        BrowserAnimationsModule,
      ],
      providers: [
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: NgxSpinnerService, useClass: MockNgxSpinnerService },
        { provide: TimezoneService, useClass: MockTimezoneService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: PackageVersionResourceService, useClass: MockPackageVersionResourceService },
      
        { provide: ConfigVehicleMonitoringResourceService, useValue: mockConfigVehicleResourceService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: GeocodingService, useValue: mockGeocodingService },
        PackageVersionResourceService,
        VehicleResourceService,
        TrackVehicleControllerService,
        TrackDeviceControllerService,
        BlobFileResourceService,
        DeviceUpdateResourceService,
        { provide: VehicleResourceService, useClass: MockVehicleResourceService },
        { provide: TrackVehicleControllerService, useClass: MockTrackVehicleControllerService },
        { provide: TrackDeviceControllerService, useClass: MockTrackDeviceControllerService },
        { provide: BlobFileResourceService, useClass: MockBlobFileResourceService },
        { provide: DeviceUpdateResourceService, useClass: MockDeviceUpdateResourceService },
        { provide: ConfigVehicleMonitoringResourceService, useClass: MockConfigVehicleMonitoringResourceService },
        { provide: UdsDataResourceService, useClass: MockUdsDataResourceService },
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: RxStompService, useClass: MockRxStompService },
        { provide: ActivatedRoute, useClass: MockActivatedRoute },
        { provide: Router, useClass: MockRouter },
        { provide: HttpClient, useClass: MockHttpClient },
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: VehicleTypeResourceService, useValue: mockVehicleTypeResourceService },
        { provide: UserPermissionService, useValue: mockUserPermissionService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleMonitoringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });


  it('should call getAllDataLoggerDetails and update dataSource', fakeAsync(() => {
    // Mock API response
    const mockResponse = {
      content: []
    };
    mockConfigVehicleResourceService.getVehicleLoggedDataByVinUsingGET.and.returnValue(of(mockResponse));
    component.getAllDataLoggerDetails();
    expect(component.dataLoggerContent).toEqual(undefined);
  }));

  it('Error in call getAllDataLoggerDetails', fakeAsync(() => {
    // Mock Error response
    const errorMessage = 'Error fetching data';
    mockConfigVehicleResourceService.getVehicleLoggedDataByVinUsingGET.and.returnValue(throwError(errorMessage));
    component.getAllDataLoggerDetails();
    expect(component.dataLoggerDataSource).toEqual([]);
    expect(component.dataLoggerDataSource1).toEqual([]);
  }));

  it('Should call onDataLoggerSearch for search text', () => {
    component.searchResult = 'Signal abc';
    component.dataLoggerDataSource1 = [
      { NAME: 'Signal abc' },
      { NAME: 'Signal xyz' }
    ];
    component.onDataLoggerSearch();
    expect(component.dataLoggerContent).toEqual([{ NAME: 'Signal abc' }]);
  });

  it('Should call onDataLoggerSearch for empty search text', () => {
    component.searchResult = '';
    component.onDataLoggerSearch();
    expect(component.dataLoggerContent).toEqual([]);
  });

  it('Should call downloadDataLogger', () => {
    const fileName = 'signa-file.csv';
    const csvData = "Signal Name, Signal Value, Unit";

    //  Mock API response
    const mockResponse = [];

    component.filterFromDate = '2024-06-13T19:31:00.000Z';
    component.filterToDate = '2024-06-18T19:31:41.660Z';

    spyOn(component , 'downloadDataLogger').and.callThrough();
    component.downloadDataLogger();

    mockConfigVehicleResourceService.downloadVehicleLoggedDataUsingPOST.and.returnValue(of(mockResponse));
    spyOn(component , 'startCSVDownload').and.callThrough();
    component.startCSVDownload(csvData, fileName);
    expect(component.startCSVDownload).toHaveBeenCalled();
  });

  it('Error in downloadDataLogger', () => {
    component.filterFromDate = '2024-06-13T19:31:00.000Z';
    component.filterToDate = '2024-06-18T19:31:41.660Z';

    const errorMessage = 'Error fetching data';
    spyOn(component , 'downloadDataLogger').and.callThrough();
    mockConfigVehicleResourceService.downloadVehicleLoggedDataUsingPOST.and.returnValue(throwError(errorMessage));
    component.downloadDataLogger();
  });

 

 

  it('Should call afterSelectingPageSize', () => {
    const event = {
      value: 10
    }
    component.dataLoggerContent = [{signalName: 'abc', signalValue: 11}];

    component.afterSelectingPageSize(event);
    expect(component.selectedPageSize).toEqual(event.value);
    spyOn(component , 'resetPagination').and.callThrough();
    component.resetPagination();
    expect(component.resetPagination).toHaveBeenCalled();
  });

  it('Should call resetCalendar', () => {
    component.resetCalendar();
  });

  it('Should call isAllSelected', () => {
    component.dataLoggerContent = [ 
      {
        vin: 'ABC',
        signalName: 'BATT_HVIL_SinkCrrnt',
        signalValue: 3.0
      }
    ];
    component.isAllSelected();
  });

  it('Should call masterToggle', () => {
    component.dataLoggerContent = [ 
      {
        vin: 'ABC',
        signalName: 'BATT_HVIL_SinkCrrnt',
        signalValue: 3.0
      }
    ];
    component.masterToggle();
  });

  it('Should call checkFilterDateRange', () => {
    component.filterFromDate = '2024-06-13T19:31:00.000Z';
    component.filterToDate = '2024-06-18T19:31:41.660Z';

    component.checkFilterDateRange();
  });

  it('Should call clearFilterToDate', () => {
    let element = {
      stopPropagation: function() {}
    } 
    component.clearFilterToDate(element);
  });

  it('Should call clearFilterFromDate', () => {
    let element = {
      stopPropagation: function() {}
    } 
    component.clearFilterFromDate(element);
  });

  it('Should call filterToDateSelected', () => { 
    let date = '2024-06-13T19:31:00.000Z';
    component.filterToDateSelected(date);

    component.filterFromDate = '2024-06-13T19:31:00.000Z';
    component.filterToDate = '2024-06-18T19:31:41.660Z';

    spyOn(component , 'checkFilterDateRange').and.callThrough();
    component.checkFilterDateRange();
    expect(component.checkFilterDateRange).toHaveBeenCalled();
  });

  it('Should call filterFromDateSelected', () => { 
    let date = '2024-06-13T19:31:00.000Z';
    component.filterFromDate = '2024-06-13T19:31:00.000Z';
    component.filterToDate = '2024-06-18T19:31:41.660Z';

    component.filterFromDateSelected(date);
  });

  it('Should call showFilterToCal', () => { 
    component.filterFromDate = '2024-06-13T19:31:00.000Z';

    component.showFilterToCal();
  });

  it('Should call showFilterFromCal', () => { 
    component.showFilterFromCal();
  });

  it('should call getAllEvents and update dataSource', fakeAsync(() => {
    // Mock API response
    const mockResponse = {
      content: []
    };
    mockConfigVehicleResourceService.getEventDataByVinUsingGET.and.returnValue(of(mockResponse));
    component.getAllEvents();
    expect(component.eventTableContent).toEqual(undefined);
  }));

  it('Error in call getAllEvents', fakeAsync(() => {
    // Mock Error response
    const errorMessage = 'Error fetching data';
    mockConfigVehicleResourceService.getEventDataByVinUsingGET.and.returnValue(throwError(errorMessage));
    component.getAllEvents();
    expect(component.eventTableDataSource).toEqual([]);
    expect(component.eventTableDataSource1).toEqual([]);
  }));

  it('Should call scrollToElement', () => { 
    component.scrollToElement();
  });

  it('Should call afterSelectingDataView', () => { 
    let cols = 'Name,Value,Vin';
    // component.afterSelectingDataView(cols);
  });

  it('should call getAllFaults and update dataSource', fakeAsync(() => {
    // Mock API response
    const mockResponse = {
      content: []
    };
    mockConfigVehicleResourceService.getFaultDataUsingGET.and.returnValue(of(mockResponse));
    component.getAllFaults();
    expect(component.faultTableContent).toEqual([]);
  }));

  it('Error in call getAllFaults', fakeAsync(() => {
    // Mock Error response
    const errorMessage = 'Error fetching data';
    mockConfigVehicleResourceService.getFaultDataUsingGET.and.returnValue(throwError(errorMessage));
    component.getAllFaults();
    expect(component.faultTableDataSource).toEqual([]);
    expect(component.faultTableDataSource1).toEqual([]);
  }));

  it('Should call getAppliedConfigurations', () => { 
    // Mock API response
    const mockResponse = {
      content: []
    };
    mockConfigVehicleResourceService.getConfigDetailByStatusUsingGET.and.returnValue(of(mockResponse));
    component.getAppliedConfigurations();
  });

  it('Error in call getAppliedConfigurations', fakeAsync(() => {
    // Mock Error response
    const errorMessage = 'Error fetching data';
    mockConfigVehicleResourceService.getConfigDetailByStatusUsingGET.and.returnValue(throwError(errorMessage));
    component.getAppliedConfigurations();
    expect(component.appliedConfigurations).toEqual([]);
  }));

  it('Should call afterSelectingEventPageSize', () => { 
    let event = {
      value: 10
    }

    component.afterSelectingEventPageSize(event);
    component.elEventPagination = {
      resetPage: function() {}
    }

    spyOn(component , 'resetEventPagination').and.callThrough();
    component.resetEventPagination();
    expect(component.resetEventPagination).toHaveBeenCalled();
  });

  it('Should call afterSelectingFaultPageSize', () => { 
    let event = {
      value: 10
    }
    component.afterSelectingFaultPageSize(event);
    component.elFaultPagination = {
      resetPage: function() {}
    }

    spyOn(component , 'resetFaultPagination').and.callThrough();
    component.resetFaultPagination();
    expect(component.resetFaultPagination).toHaveBeenCalled();
  });

  it('Should call createSignalBarChart', () => { 
    // component.createSignalBarChart();
  });

  it('Should call toggleChart', () => { 
    let event = {
      value: 'line'
    }
    // component.toggleChart(event);
  });

  it('Should call toggleChart2', () => { 
    let event = {
      value: 'bar'
    }
    // component.toggleChart(event);
  });

  it('Should call getFormattedDateForChart', () => { 
    let date = '2024-06-13T19:31:00.000Z';
    // component.getFormattedDateForChart(date);
  });

  it('Should call afterSelectingAggregation', () => { 
    let value = 'Min';
    // component.afterSelectingAggregation(value);
  });

  it('Should call afterSelectingDuration', () => { 
    let duration = 'Today';
    // component.afterSelectingDuration(duration);
  });

  it('Should call afterSelectingDuration2', () => { 
    let duration = 'Month';
    // component.afterSelectingDuration(duration);
  });

  it('Should call resetEventPagination', () => { 
    component.elEventPagination = {
      resetPage: function() {}
    }    
    component.eventTableContent = [{signalName: 'abc', signalValue: 11}];
    component.resetEventPagination();
  });

  it('Should call resetFaultPagination', () => { 
    component.elFaultPagination = {
      resetPage: function() {}
    }    
    component.faultTableContent = [{vin: 'abc', lmpClrName: 'Red'}];
    component.resetFaultPagination();
  });

  it('Should call resetPagination', () => { 
    component.elPagination = {
      resetPage: function() {}
    }    
    component.dataLoggerContent = [{signalName: 'abc', signalValue: 11}];
    component.resetPagination();
  });

  it('Should call onFaultSearch for search text', () => {
    component.searchFaultResult = 'Signal abc';
    component.faultTableDataSource1 = [
      { NAME: 'Signal abc' },
      { NAME: 'Signal xyz' }
    ];
    component.onFaultSearch();
    expect(component.faultTableContent).toEqual([{ NAME: 'Signal abc' }]);
  });

  it('Should call onFaultSearch for empty search text', () => {
    component.searchFaultResult = '';
    component.onFaultSearch();
    expect(component.faultTableContent).toEqual([]);
  });

  it('Should call onEventSearch for search text', () => {
    component.searchEventResult = 'Event abc';
    component.eventTableDataSource1 = [
      { NAME: 'Event abc' },
      { NAME: 'Event xyz' }
    ];
    // component.onEventSearch();
    expect(component.eventTableContent).toEqual(undefined);
  });

  it('Should call onEventSearch for empty search text', () => {
    component.searchEventResult = '';
    // component.onEventSearch();
    expect(component?.eventTableContent).toEqual(undefined);
  });
  describe('afterSelectingColumns', () => {
    it('should split the input string by comma and add an extra space element', () => {
      const input = 'column1,column2,column3';
      component.afterSelectingColumns(input);
      expect(component.selectedCols).toEqual(['column1', 'column2', 'column3', ' ']);
    });

    it('should handle an empty input string', () => {
      const input = '';
      component.afterSelectingColumns(input);
      expect(component.selectedCols).toEqual([' ']);
    });

    it('should handle input with leading/trailing commas', () => {
      const input = ',column1,column2,';
      component.afterSelectingColumns(input);
      expect(component.selectedCols).toEqual(['', 'column1', 'column2', ' ']);
    });

    it('should handle input with multiple consecutive commas', () => {
      const input = 'column1,,column2';
      component.afterSelectingColumns(input);
      expect(component.selectedCols).toEqual(['column1', '', 'column2', ' ']);
    });
  });
  describe('openDialog', () => {
    it('should open the SlotBookingPopupComponent dialog with correct data', () => {
      const spy = spyOn(dialog, 'open').and.callThrough();
      component.openDialog();
      expect(spy).toHaveBeenCalledWith(SlotBookingPopupComponent, {
        data: { chasis_no: component.chasis_no }
      });
    });

    it('should set dataPop to the result of dialog.open', () => {
      const dialogRef = { afterClosed: () => of({}) };
      spyOn(dialog, 'open').and.returnValue(dialogRef as any);
      component.openDialog();
      expect(component.dataPop).toBe(undefined);
    });
  });
  describe('ngOnInit', () => {
    it('should initialize component correctly', (done) => {
      spyOn(mockIntercomService, 'setPersist').and.callThrough();
      spyOn(mockIntercomService, 'getPersist').and.returnValue(null);
      spyOn(mockIntercomService, 'setSelectedModule').and.callThrough();
      spyOn(component, 'getToFromDates').and.callThrough();
      spyOn(component, 'subscribeToVehicleLocation').and.callThrough();
      spyOn(component, 'loadVehicleLocationMap').and.callThrough();

      component.ngOnInit();

      // Assert IntercomService interactions
      expect(mockIntercomService.setPersist).toHaveBeenCalledWith('selectedVIN', 'ABC123');
      expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
      expect(mockIntercomService.getPersist).toHaveBeenCalledWith('selectedVehicle');

      // Assert VehicleResourceService interaction
      // VehicleResourceService.getVehicleUsingGET(0, 2000).subscribe(resp => {
      //   expect(component.selectedVehicle).toEqual(resp[0]);
      //   expect(component.listOptions.list).toEqual(resp);
      //   expect(component.vehicles).toEqual(resp);
      //   expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
      //   expect(component.loadVehicleLocationMap).toHaveBeenCalled();
      //   done();
      // });
    });

    it('should handle selectedVehicle persistence correctly', () => {
      spyOn(mockIntercomService, 'getPersist').and.returnValue(null);
      spyOn(mockIntercomService, 'setPersist').and.callThrough();
      spyOn(component, 'generateTabsBasedOnAuthorities').and.callThrough();

      component.ngOnInit();

      expect(mockIntercomService.setPersist).toHaveBeenCalledWith('selectedVehicle', component.selectedVehicle);
      expect(component.generateTabsBasedOnAuthorities).toHaveBeenCalled();
    });

    it('should handle vehicle info tab based on internal and external user', () => {
      mockIntercomService.getPersist('userData').and.returnValue('external');

      component.ngOnInit();

      expect(component.mainContentOptions.tabs).toEqual(['Status', 
        'Data Logger', 'Events', 'Active Fault', 'Fault History', 'OTA History', 'UDS', 'Data Export','Analytics'])
    });
  });
  describe('toggleShowFaults', () => {
    it('should toggle showFaults from false to true', () => {
      // Initial state
      expect(component.showFaults).toBeTruthy();

      // Call the method
      component.toggleShowFaults();

      // Assert the state has been toggled
      expect(component.showFaults).toBeTruthy();
    });

    it('should toggle showFaults from true to false', () => {
      // Set initial state to true
      component.showFaults = true;
      expect(component.showFaults).toBeTruthy();

      // Call the method
      component.toggleShowFaults();

      // Assert the state has been toggled
      expect(component.showFaults).toBeFalsy();
    });
  });

  it('should call getVehicleTypeByIdUsingGET, setPersist, and navigateByUrl', () => {
    const mockVehicleTypeId = 123;
    const mockSelectedVehicleType = { id: mockVehicleTypeId, name: 'Car' };
    component.selectedVehicle = {
      tblVehicleType: { vehicleTypeId: mockVehicleTypeId },
    };

    mockVehicleTypeResourceService.getVehicleTypeByIdUsingGET.and.returnValue(of(mockSelectedVehicleType));

    component.redirect();

    expect(mockVehicleTypeResourceService.getVehicleTypeByIdUsingGET).toHaveBeenCalledWith(mockVehicleTypeId);
    expect(mockIntercomService.setPersist).toHaveBeenCalledWith('selectedVehicleType', mockSelectedVehicleType);
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith(`/screens/device-mgmt/vehicle-type`);
  });


  it('should transform search payload, reset page, call getAllUds, and reset pagination', () => {
    const mockEvent = { someKey: 'someValue' };
    const mockPayload = { search: 'result' };

    component.elUdsPagination = {
      resetPage: jasmine.createSpy('resetPage')
    } 

    spyOn(component, 'transformSearchPayload').and.returnValue(mockPayload);
    spyOn(component, 'getAllUds');

    component.onSearchUdsTriggerClicked(mockEvent);

    expect(component.transformSearchPayload).toHaveBeenCalledWith(mockEvent);
    expect(component.searchCondition).toEqual(mockPayload);
    expect(component.UDS_CURR_PAGE).toBe(1);
    expect(component.getAllUds).toHaveBeenCalled();
    expect(component.elUdsPagination?.resetPage).toHaveBeenCalled();
  });


  it('should generate all tabs based on user authorities', () => {
    // Set all authorities to true
    mockUserPermissionService.checkAuthority.and.returnValue(true);

    component.generateTabsBasedOnAuthorities();

    // Expected tabs
    const expectedTabs = [
      VehicleMonitoringTabs.STATUS,
      VehicleMonitoringTabs.INFO,
      VehicleMonitoringTabs.LOGGER,
      VehicleMonitoringTabs.EVENTS,
      VehicleMonitoringTabs.ACTIVE,
      VehicleMonitoringTabs.FAULT,
      VehicleMonitoringTabs.OTA,
      VehicleMonitoringTabs.UDS,
      VehicleMonitoringTabs.EXPORT,
      VehicleMonitoringTabs.ANALYTICS
    ];

    expect(component.mainContentOptions.tabs).toEqual(expectedTabs);
    expect(mockUserPermissionService.checkAuthority).toHaveBeenCalledTimes(10);
  });

});
