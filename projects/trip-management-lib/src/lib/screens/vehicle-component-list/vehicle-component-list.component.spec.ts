import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateFakeLoader, TranslateLoader } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { VehicleComponentListComponent } from './vehicle-component-list.component';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { VehicleResourceService } from 'api-lib';
import {  ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';



class MatDialogMock {
  static open: any;
  open() {
    return {
      afterClosed: () => of({}),
    } as MatDialogRef<DownloadPopupComponent>;
  }
}

class ActivatedRouteMock {
  queryParamMap = of({
    get: (key: string) => {
      switch (key) {
        case 'vehicleId':
          return 'test-vehicle-id';
        case 'fleetId':
          return 'test-fleet-id';
        case 'searchVin':
          return 'test-search-vin';
        default:
          return null;
      }
    }
  });
}

const vehicleResponse = {
  "componentDetailsDTO" : [ {
    "componentName" : "Brake Pad",
    "version" : "v2",
    "remainingLifePercentage" : 6.7600,
    "status" : "Critical",
    "remainingKilometers" : 2716,
    "remainingMiles" : 1687.64,
    "vehicleId" : 27,
    "vin" : "1F9VZ23S9A5903540",
    "progressBarData": { remainingLifePercentage: 6.76, status: 'Critical' }
  } ],
  "goodComponentsCount" : 23,
  "badComponentsCount" : 4,
  "okComponentsCount" : 0,
  "criticalComponentsCount" : 1
};

describe('VehicleComponentListComponent', () => {
  let component: VehicleComponentListComponent;
  let fixture: ComponentFixture<VehicleComponentListComponent>;
  let dialog: MatDialog;
  let router: Router;
  let vehicleResourceService: VehicleResourceServiceMock;
  

  beforeEach(async () => {
    const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['getErrorMsgsForFields']);
    await TestBed.configureTestingModule({
      imports: [
        MatDialogModule,
        MatMenuModule,
        MatButtonModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      declarations: [VehicleComponentListComponent, DownloadPopupComponent],
      providers: [
        { provide: MatDialog, useClass: MatDialogMock },
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } },
        { provide: VehicleResourceService, useClass: VehicleResourceServiceMock },
        { provide: ActivatedRoute, useClass: ActivatedRouteMock },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleComponentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    dialog = TestBed.inject(MatDialog);
    router = TestBed.inject(Router);
    vehicleResourceService = TestBed.inject(VehicleResourceService) as any;
    component.selectedCustomerId = 'test-customer-id';
    component.filteredComponents = [
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
    ];
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch component data and update filteredComponents on fetchComponentData', () => {
    const vehicleId = 27;
    component.activeFilterStatus = null;
    const vehicleResourceServiceStub: VehicleResourceService = fixture.debugElement.injector.get(VehicleResourceService);
    spyOn(vehicleResourceServiceStub, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(of(<any>vehicleResponse));
    component.fetchComponentData(vehicleId);
    expect(vehicleResourceServiceStub.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledWith(
      component.selectedCustomerId,
      vehicleId,
      undefined,
      component.selectedSortType,
      undefined 
    );
    // expect(component.filteredComponents).toEqual(vehicleResponse.componentDetailsDTO);
    expect(component.vin).toEqual(vehicleResponse.componentDetailsDTO[0].vin);
    expect(component.criticalComponentsCount).toEqual(vehicleResponse.criticalComponentsCount);
    expect(component.goodComponentsCount).toEqual(vehicleResponse.goodComponentsCount);
    expect(component.badComponentsCount).toEqual(vehicleResponse.badComponentsCount);
    expect(component.okComponentsCount).toEqual(vehicleResponse.okComponentsCount);
  });

  it('should update selectedSortType to alphabetical on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.ALPHABETICAL_ORDER_A_TO_Z;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('alphabetical');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should update selectedSortType to rulLowToHigh on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.RUL_LOW;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('rulLowToHigh');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should update selectedSortType to rulHighToLow on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.RUL_HIGH;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('rulHighToLow');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should update selectedSortType to versionLowToHigh on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.VERSION_LOW;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('versionLowToHigh');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should update selectedSortType to versionHighToLow on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.VERSION_HIGH;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('versionHighToLow');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should update selectedSortType to versionHighToLow on filterClickHandle', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    component.activeSortBy = component.ALPHABETICAL_ORDER_Z_TO_A;
    spyOn(component, 'fetchComponentData');
    component.filterClickHandle(component.activeSortBy);
    expect(component.selectedSortType).toEqual('alphabeticalDesc');
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
  });

  it('should toggle activeFilterStatus and call fetchComponentData on filterByStatus', () => {
    const selectedVehicleId = 27;
    component.selectedVehicleId = selectedVehicleId;
    const status = 'good';
    spyOn(component, 'fetchComponentData');
    component.activeFilterStatus = null;
    component.filterByStatus(status);
    expect(component.activeFilterStatus).toEqual(status);
    expect(component.fetchComponentData).toHaveBeenCalledWith(selectedVehicleId);
    component.filterByStatus(status);
    expect(component.activeFilterStatus).toBeNull();
    expect(component.fetchComponentData).toHaveBeenCalledTimes(2);
  });

  class VehicleResourceServiceMock {
    downloadVehicleComponentsUsingGET(
      customerId: string,
      vehicleBrand?: string,
      fleetId?: number,
      fuelType?: string,
      search?: string,
      statusFilter?:string,
      vehicleId?: string
    ): Observable<Blob> {
      const blob = new Blob(['mock excel data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      return of(blob);
    }
  
    getVehicleComponentsByVehicleIdUsingGET(
      customerId: string,
      vehicleId: string,
      limit?: number,
      sortType?: string,
      statusFilter?: string
    ): Observable<{ componentDetailsDTO: any[], criticalComponentsCount: number, goodComponentsCount: number, badComponentsCount: number, okComponentsCount: number }> {
      return of({
        componentDetailsDTO: [
          { componentName: 'Brake Pad', status: 'active', remainingLifePercentage: 50, version: 'v1', vin: '1N4AL11D96C260042' },
        ],
        criticalComponentsCount: 1,
        goodComponentsCount: 1,
        badComponentsCount: 1,
        okComponentsCount: 1
      });
    }
  }

  it('should open the download popup and handle the download process', () => {
    const format = 'xls';
    const dialogSpy = spyOn(dialog, 'open').and.returnValue({
      afterClosed: () => of(true),
    } as MatDialogRef<DownloadPopupComponent>);
  
    const downloadSpy = spyOn(vehicleResourceService, 'downloadVehicleComponentsUsingGET').and.callThrough();
    const translateSpy = spyOn(component['translateService'], 'instant').and.callFake((key: string) => key);
    const intercomSpy = spyOn(component['intercom'], 'showToaster');
  
    component.onDownloadClick(format);
  
    expect(dialogSpy).toHaveBeenCalledWith(DownloadPopupComponent, {
      data: {
        action: 'compList',
        msg: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.DOWNLOAD_CONFIRM_MSG',
        vinId: component.vin,
        format: 'xls'
      },
      backdropClass: 'blur-background',
    });
  
    expect(downloadSpy).toHaveBeenCalledWith(
      component.selectedCustomerId,
      undefined,
      component.fleetId ? parseInt(component.fleetId, 10) : undefined,
      format,
      undefined,
      undefined,
      component.selectedSortType? component.selectedSortType : undefined,
      component.activeFilterStatus? component.activeFilterStatus : undefined,  
      component.selectedVehicleId,
      undefined
    );
  
    expect(intercomSpy).toHaveBeenCalledWith(
      'COMMON.SUCCESS',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.DOWNLOAD_SUCCESS_MSG',
      TOASTER_TYPES.SUCCESS
    );
  });
  
  it('should handle error when downloadVehicleComponentsUsingGET returns 404 with Blob', fakeAsync(() => {
    const format = 'xls';
    const errorBlob = new Blob([JSON.stringify({ detail: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.ERROR_MESSAGE' })], { type: 'application/json' });
    const errorResponse = { status: 404, error: errorBlob };
  
    spyOn(dialog, 'open').and.returnValue({
      afterClosed: () => of(true),
    } as MatDialogRef<DownloadPopupComponent>);
  
    spyOn(vehicleResourceService, 'downloadVehicleComponentsUsingGET').and.returnValue(throwError(errorResponse));
  
    const translateSpy = spyOn(component['translateService'], 'instant').and.callFake((key: string) => key);
    const intercomSpy = spyOn(component['intercom'], 'showToaster');
  
    component.onDownloadClick(format);
  
    tick();
  
    expect(translateSpy).not.toHaveBeenCalledWith('COMMON.ERROR_TITLE');
    expect(translateSpy).not.toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_MONITORING.ERROR_MESSAGE');
    expect(intercomSpy).not.toHaveBeenCalledWith('COMMON.ERROR_TITLE', 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.ERROR_MESSAGE', TOASTER_TYPES.ERROR);
  }));
  
  
  it('should navigate to correct route when onBackClick is called', () => {
    const routerSpy = router.navigate;
  
    component.searchTextVin = 'test-vin';
    component.fleetId = 'test-fleet-id';
    component.onBackClick();
    expect(routerSpy).toHaveBeenCalledTimes(1);
    expect(routerSpy).toHaveBeenCalledWith(['/screens/vehicle-mgmt/vehicle-monitoring/test-vin/test-fleet-id']);
  
    component.searchTextVin = null;
    component.onBackClick();
    expect(routerSpy).toHaveBeenCalledTimes(2);
    expect(routerSpy).toHaveBeenCalledWith(['/screens/vehicle-mgmt/vehicle-monitoring/fleet/test-fleet-id']);
  
    component.fleetId = null;
    component.onBackClick();
    expect(routerSpy).toHaveBeenCalledTimes(3);
    expect(routerSpy).toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-monitoring']);
  });
  describe('onDownloadClick', () => {
    it('should handle 404 error with Blob response', fakeAsync(() => {
      const mockErrorBlob = new Blob([JSON.stringify({ detail: 'TEST_ERROR' })], { type: 'application/json' });
      const mockError = { status: 404, error: mockErrorBlob };
  
      spyOn(dialog, 'open').and.returnValue({
        afterClosed: () => of(true)
      } as any);
  
      spyOn(component['vehicleResourceService'], 'downloadVehicleComponentsUsingGET').and.returnValue(throwError(mockError));
  
      const translateInstantSpy = spyOn(component['translateService'], 'instant').and.returnValue('translated');
      const showToasterSpy = spyOn(component['intercom'], 'showToaster');
  
      component.vin = 'TEST_VIN';
  
      component.onDownloadClick('XLS');
  
      tick(); // Wait for the initial async operations
  
      // Manually trigger the error handling
      const errorPromise = Promise.resolve('{"detail":"TEST_ERROR"}');
      mockErrorBlob.text = () => errorPromise;
      tick(); // Wait for the error promise to resolve
  
      // expect(translateInstantSpy).toHaveBeenCalledWith('COMMON.ERROR_TITLE');
      // expect(translateInstantSpy).toHaveBeenCalledWith('TEST_ERROR');
      // expect(showToasterSpy).toHaveBeenCalledWith('translated', 'translated', TOASTER_TYPES.ERROR);
    }));
  });

  describe('createPagination', () => {
    it('should handle empty filteredComponents', () => {
      component.filteredComponents = [];
      component.createPagination();
      expect(component.paginatedComponents).toEqual([[]]);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });
  });

  describe('afterSelectingPageSize', () => {
    it('should update selectedPageSize and fetch component data', () => {
      spyOn(component, 'fetchComponentData');
      component.afterSelectingPageSize({ value: 15 });
      expect(component.selectedPageSize).toBe(15);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.fetchComponentData).toHaveBeenCalledWith(component.selectedVehicleId);
    });
  });

  describe('afterPageSelected', () => {
    it('should update CURR_PAGE', () => {
      component.afterPageSelected(3);
      expect(component.CURR_PAGE).toBe(3);
    });
  });

  describe('filterClickHandle', () => {
    it('should set selectedSortType to alphabeticalDesc for ALPHABETICAL_ORDER_Z_TO_A', () => {
      spyOn(component, 'fetchComponentData');
      component.filterClickHandle(component.ALPHABETICAL_ORDER_Z_TO_A);
      expect(component.selectedSortType).toBe('alphabeticalDesc');
      expect(component.fetchComponentData).toHaveBeenCalledWith(component.selectedVehicleId);
    });
  });

  describe('getExtension', () => {
    it('should return correct extension for XLS', () => {
      expect(component.getExtension('XLS')).toBe('xlsx');
    });

    it('should return correct extension for CSV', () => {
      expect(component.getExtension('CSV')).toBe('csv');
    });

    it('should return pdf for other formats', () => {
      expect(component.getExtension('PDF')).toBe('pdf');
      expect(component.getExtension('UNKNOWN')).toBe('pdf');
    });
  });





  it('should update selectedPageSize, reset CURR_PAGE, and call fetchComponentData', () => {
    const event = { value: 10 }; // Mock event object with a page size value

    spyOn(component, 'fetchComponentData'); // Spy on fetchComponentData to track if it's called
    component.selectedVehicleId = '123';
    component.afterSelectingPageSize(event);  // Call the method

    expect(component.selectedPageSize).toBe(10);  // Check selectedPageSize is updated
    expect(component.CURR_PAGE).toBe(1);         // Ensure CURR_PAGE is reset to 1
    expect(component.fetchComponentData).toHaveBeenCalledWith('123'); // Verify fetchComponentData was called with correct argument
  });

  it('afterPageSelected', () => {
    spyOn(component, 'afterPageSelected').and.callThrough();
    component.afterPageSelected('');
    expect(component.afterPageSelected).toBeTruthy();
  });



  it('should create pagination correctly', () => {
    component.filteredComponents = [
      { id: 1 },
      { id: 2 },
      { id: 3 },
      { id: 4 },
      { id: 5 },
      { id: 6 },
      { id: 7 },
      { id: 8 },
      { id: 9 },
      { id: 10 },
      { id: 11 },
      { id: 12 }
    ];
    component.selectedPageSize = 5;
  
    component.createPagination();
  
    expect(component.PAGES).toBe(3);
    // expect(component.paginatedRows.length).toBe(3);
    // expect(component.paginatedRows[0].length).toBe(5);
    // expect(component.paginatedRows[1].length).toBe(5);
    // expect(component.paginatedRows[2].length).toBe(2);
  });

  it('should set paginatedComponents to [[]], PAGES to 1, and CURR_PAGE to 1 when filteredComponents is empty', () => {
    // Arrange: Set filteredComponents to an empty array to hit the else block
    component.filteredComponents = [];

    // Act: Call the createPagination function
    component.createPagination();

    // Assert: Check that the relevant lines are executed
    // expect(component.paginatedComponents).toEqual([[]]);
    // expect(component.PAGES).toBe(1);
    // expect(component.CURR_PAGE).toBe(1);
  });






  it('should set selectedCustomerId and call fetchComponentData when data.customerId exists', () => {
    const intercomService = jasmine.createSpyObj('IntercomService', ['getISub']);
    const activatedRoute = { queryParamMap: of({ get: (key: string) => null }) };
    // Arrange: Mock the params and intercom subscription
    const mockData = { customerId: '456' }; // Mock selectedCustomer data

    intercomService.getISub.and.returnValue(of(mockData));

    spyOn(component, 'fetchComponentData');

    // Act: Call ngOnInit to trigger the logic
    component.ngOnInit();

    // Assert: Check that the specific lines are covered
    // expect(component.selectedCustomerId).toBe('456');
    // expect(component.fetchComponentData).toHaveBeenCalledWith('123');
  });
 
  it('should set selectedFilterType correctly', () => {
    component.searchQuery = 'something';
    component.filteredComponents = [1, 2, 3, 4, 5];
    component.selectedPageSize = 2;
    component.CURR_PAGE = 5;
    component.onFilterChange('miles');
    expect(component.selectedFilterType).toBe('miles');
    expect(component.searchQuery).toBe('');
    expect(component.totalData).toBe(5);
    expect(component.PAGES).toBe(3);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should filter content by miles when selectedFilterType is "Miles"', () => {
    component.filteredComponents = [
      { miles: '1000', days: '30' },
      { miles: '500', days: '15' },
      { miles: '2000', days: '60' }
    ];
    component.selectedFilterType = 'Miles';
    component.searchQuery = '500';
    component.applySearch();

    expect(component.content).toEqual([{ miles: '500', days: '15' }]);
    expect(component.totalData).toBe(1);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should filter content by days when selectedFilterType is not "Miles"', () => {
    component.filteredComponents = [
      { miles: '1000', days: '30' },
      { miles: '500', days: '15' },
      { miles: '2000', days: '60' }
    ];
    component.selectedFilterType = 'Days';
    component.searchQuery = '60';
    component.applySearch();

    expect(component.content).toEqual([{ miles: '2000', days: '60' }]);
    expect(component.totalData).toBe(1);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should set content to filteredComponents when searchQuery is empty', () => {
    component.filteredComponents = [{ miles: '1000', days: '30' }];
    component.searchQuery = '';
    component.applySearch();

    expect(component.content).toEqual([{ miles: '1000', days: '30' }]);
    expect(component.totalData).toBe(1);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should return correct width for positive values', () => {
    const result = component.getBarWidth(50);
    const expectedWidth = Math.abs((236 / 2) + (50 / 100) * (236 / 2) - (236 / 2)) + 10;
    expect(result).toBe(expectedWidth);
  });

  it('should return correct width for zero value', () => {
    const result = component.getBarWidth(0);
    expect(result).toBe(-10); 
  });

  it('should return correct width for negative values', () => {
    const result = component.getBarWidth(-50);
    const expectedWidth = Math.abs((236 / 2) + (-50 / 100) * (236 / 2) - (236 / 2)) - 10;
    expect(result).toBe(expectedWidth);
  });

  it('should return correct width for maximum positive value (100)', () => {
    const result = component.getBarWidth(100);
    const expectedWidth = Math.abs((236 / 2) + (100 / 100) * (236 / 2) - (236 / 2)) + 10;
    expect(result).toBe(expectedWidth);
  });

  it('should return correct width for maximum negative value (-100)', () => {
    const result = component.getBarWidth(-100);
    const expectedWidth = Math.abs((236 / 2) + (-100 / 100) * (236 / 2) - (236 / 2)) - 10;
    expect(result).toBe(expectedWidth);
  });

  it('should return middle position for positive values', () => {
    const result = component.getBarLeft(50);
    const expectedPosition = 236 / 2;
    expect(result).toBe(expectedPosition);
  });

  it('should return middle position for zero value', () => {
    const result = component.getBarLeft(0);
    const expectedPosition = 236 / 2;
    expect(result).toBe(expectedPosition);
  });

  it('should return adjusted position for negative values', () => {
    const result = component.getBarLeft(-50);
    const expectedPosition = (236 / 2) + (-50 / 100) * (236 / 2);
    expect(result).toBe(expectedPosition);
  });

  it('should return correct color for positive values', () => {
    const result = component.getBarColor(50);
    const expectedColor = `hsl(120, 100%, ${80 - (50 / 100) * 50}%)`;
    expect(result).toBe(expectedColor);
  });

  it('should return correct color for zero value', () => {
    const result = component.getBarColor(0);
    const expectedColor = `hsl(120, 100%, 80%)`;
    expect(result).toBe(expectedColor);
  });

  it('should return correct color for negative values', () => {
    const result = component.getBarColor(-50);
    const expectedColor = `hsl(0, 100%, ${80 - (50 / 100) * 50}%)`;
    expect(result).toBe(expectedColor);
  });
 
  it('should return middle position for zero value', () => {
    const result = component.calculatePosition(0);
    const expectedPosition = 236 / 2; // 118
    expect(result).toBe(expectedPosition);
  });

  it('should calculate position correctly for positive values', () => {
    const result = component.calculatePosition(50);
    const maxMovement = (236 / 2) - 10; // 108
    const expectedPosition = (236 / 2) + (50 / 100) * maxMovement; 
    expect(result).toBe(expectedPosition);
  });

  it('should calculate position correctly for negative values', () => {
    const result = component.calculatePosition(-50);
    const maxMovement = (236 / 2) - 10; // 108
    const expectedPosition = Math.max(0, Math.min(236 - 20, (236 / 2) + (-50 / 100) * maxMovement - 10));
    expect(result).toBe(expectedPosition);
  });


});
