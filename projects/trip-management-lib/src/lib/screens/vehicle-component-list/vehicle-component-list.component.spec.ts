import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateFakeLoader, TranslateLoader } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { VehicleComponentListComponent } from './vehicle-component-list.component';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { VehicleResourceService } from 'api-lib';
import {  TOASTER_TYPES } from 'common-lib';



class MatDialogMock {
  open() {
    return {
      afterClosed: () => of({}),
    } as MatDialogRef<DownloadPopupComponent>;
  }
}

class VehicleResourceServiceMock {
  getVehicleComponentsByVehicleIdUsingGET(customerId, vehicleId) {
    return of({
      componentDetailsDTO: [
        { componentName: 'Brake Pad', status: 'active', remainingLifePercentage: 50, version: 'v1', vin: '1N4AL11D96C260042' },
      ]
    });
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

describe('VehicleComponentListComponent', () => {
  let component: VehicleComponentListComponent;
  let fixture: ComponentFixture<VehicleComponentListComponent>;
  let dialog: MatDialog;
  let router: Router;
  let vehicleResourceService: VehicleResourceServiceMock;

  beforeEach(async () => {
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
        { provide: ActivatedRoute, useClass: ActivatedRouteMock }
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

  it('should fetch component data successfully', () => {
    const vehicleId = 'test-vehicle-id';
    const customerId = 'test-customer-id';
    const response = {
      componentDetailsDTO: [
        {
          componentName: 'Part A',
          status: 'active',
          remainingLifePercentage: 50,
          remainingMiles: 100,
          version: 'v1',
          vin: '123456'
        },
        {
          componentName: 'Part B',
          status: 'inactive',
          remainingLifePercentage: 20,
          remainingMiles: 50,
          version: 'v2',
          vin: '789012'
        }
      ]
    };
  
    spyOn(vehicleResourceService, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(of(response));
  
    component.selectedCustomerId = customerId;
    component.fetchComponentData(vehicleId);
  
    expect(vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledTimes(1);
    expect(vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledWith(customerId, vehicleId);
    expect(component.components).toEqual([
      {
        name: 'Part A',
        status: 'active',
        remainingLife: 50,
        remainingMiles: 100,
        version: 'v1',
        vin: '123456'
      },
      {
        name: 'Part B',
        status: 'inactive',
        remainingLife: 20,
        remainingMiles: 50,
        version: 'v2',
        vin: '789012'
      }
    ]);
    expect(component.filteredComponents).toEqual(component.components);
    expect(component.vin).toBe('123456');
  });

  it('should handle error when fetching component data', () => {
    const vehicleId = 'test-vehicle-id';
    const customerId = 'test-customer-id';
    const error = new Error('Error fetching vehicle components');
  
    spyOn(vehicleResourceService, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(throwError(error));  
    component.selectedCustomerId = customerId;
    component.fetchComponentData(vehicleId);
  
    expect(vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledTimes(1);
    expect(vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledWith(customerId, vehicleId);
    expect(component.components).toEqual([]);
    expect(component.filteredComponents).toEqual([]);
  });

  it('should sort by alphabetical order', () => {
    component.filteredComponents = [
      { name: 'Component C', remainingLife: 50, version: 'v2' },
      { name: 'Component A', remainingLife: 30, version: 'v1' },
      { name: 'Component B', remainingLife: 70, version: 'v3' },
    ];
    component.activeSortBy = component.ALPHABETICAL_ORDER;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component A', remainingLife: 30, version: 'v1' },
      { name: 'Component B', remainingLife: 70, version: 'v3' },
      { name: 'Component C', remainingLife: 50, version: 'v2' },
    ]);
  });
  
  it('should sort by RUL low to high', () => {
    component.filteredComponents = [
      { name: 'Component A', remainingLife: 50, version: 'v2' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component C', remainingLife: 70, version: 'v3' },
    ];
    component.activeSortBy = component.RUL_LOW;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component A', remainingLife: 50, version: 'v2' },
      { name: 'Component C', remainingLife: 70, version: 'v3' },
    ]);
  });

  it('should sort by RUL high to low', () => {
    component.filteredComponents = [
      { name: 'Component A', remainingLife: 50, version: 'v2' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component C', remainingLife: 70, version: 'v3' },
    ];
    component.activeSortBy = component.RUL_HIGH;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component C', remainingLife: 70, version: 'v3' },
      { name: 'Component A', remainingLife: 50, version: 'v2' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
    ]);
  });

  it('should sort by version low to high', () => {
    component.filteredComponents = [
      { name: 'Component A', remainingLife: 50, version: 'v3' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component C', remainingLife: 70, version: 'v2' },
    ];
    component.activeSortBy = component.VERSION_LOW;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component C', remainingLife: 70, version: 'v2' },
      { name: 'Component A', remainingLife: 50, version: 'v3' },
    ]);
  });

  it('should sort by version high to low', () => {
    component.filteredComponents = [
      { name: 'Component A', remainingLife: 50, version: 'v3' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
      { name: 'Component C', remainingLife: 70, version: 'v2' },
    ];
    component.activeSortBy = component.VERSION_HIGH;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component A', remainingLife: 50, version: 'v3' },
      { name: 'Component C', remainingLife: 70, version: 'v2' },
      { name: 'Component B', remainingLife: 30, version: 'v1' },
    ]);
  });

  it('should sort by default (alphabetical order) when no activeSortBy is set', () => {
    component.filteredComponents = [
      { name: 'Component C', remainingLife: 50, version: 'v2' },
      { name: 'Component A', remainingLife: 30, version: 'v1' },
      { name: 'Component B', remainingLife: 70, version: 'v3' },
    ];
    component.activeSortBy = null;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Component A', remainingLife: 30, version: 'v1' },
      { name: 'Component B', remainingLife: 70, version: 'v3' },
      { name: 'Component C', remainingLife: 50, version: 'v2' },
    ]);
  });

  it('should set activeSortBy, call sortData, and set isResetActiveForActive to true', () => {
    const filterOption = component.ALPHABETICAL_ORDER;
    component.activeSortBy = null;
    component.isResetActiveForActive = false;

    spyOn(component, 'sortData').and.callThrough();

    component.filterClickHandle(filterOption);

    expect(component.activeSortBy).toBe(filterOption);
    expect(component.sortData).toHaveBeenCalled();
    expect(component.isResetActiveForActive).toBeTruthy();
  });

  it('should reset filter when type is "active"', () => {
    component.activeSortBy = 'someSortOption';
    component.isResetActiveForActive = true;
    component.activeFilterStatus = 'someStatus';
    component.components = [
      { componentName: 'Part A' },
      { componentName: 'Part B' }
    ];
    component.filteredComponents = [...component.components];
    component.resetFilter('active');

    expect(component.activeSortBy).toBeNull();
    expect(component.isResetActiveForActive).toBeFalsy();
    expect(component.filteredComponents).toEqual(component.components);
    expect(component.activeFilterStatus).toBeNull();
  });

  it('should reset filter and call sortData when type is "status"', () => {
    spyOn(component, 'sortData');

    component.activeFilterStatus = 'someStatus';
    component.components = [
      { componentName: 'Part A' },
      { componentName: 'Part B' }
    ];
    component.filteredComponents = [...component.components];
    component.resetFilter('status');

    expect(component.activeFilterStatus).toBeNull();
    expect(component.filteredComponents).toEqual(component.components);
    expect(component.sortData).toHaveBeenCalled();
  });

  it('should call resetFilter when activeFilterStatus is equal to the provided status', () => {
    spyOn(component, 'resetFilter');

    component.activeFilterStatus = 'activeStatus';
    component.filterByStatus('activeStatus');

    expect(component.resetFilter).toHaveBeenCalledWith('status');
  });

  it('should update activeFilterStatus and filter components when status is different', () => {
    spyOn(component, 'sortData');

    component.components = [
      { status: 'active', componentName: 'Part A' },
      { status: 'inactive', componentName: 'Part B' }
    ];
    component.filteredComponents = [...component.components];

    component.filterByStatus('active');

    expect(component.activeFilterStatus).toBe('active');
    expect(component.filteredComponents).toEqual([{ status: 'active', componentName: 'Part A' }]);
    expect(component.sortData).toHaveBeenCalled();
  });

  class VehicleResourceServiceMock {
    downloadVehicleComponentsInExcelUsingGET(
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
  
    getVehicleComponentsByVehicleIdUsingGET(vehicleId: string): Observable<{ componentDetailsDTO: any[] }> {
      return of({
        componentDetailsDTO: [
          { componentName: 'Brake Pad', status: 'active', remainingLifePercentage: 50, version: 'v1', vin: '1N4AL11D96C260042' },
        ],
      });
    }
  }

  it('should open the download popup and handle the download process', () => {
    const dialogSpy = spyOn(dialog, 'open').and.returnValue({
      afterClosed: () => of(true),
    } as MatDialogRef<DownloadPopupComponent>);
  
    const downloadSpy = spyOn(vehicleResourceService, 'downloadVehicleComponentsInExcelUsingGET').and.callThrough();
    const translateSpy = spyOn(component['translateService'], 'instant').and.callFake((key: string) => key);
    const intercomSpy = spyOn(component['intercom'], 'showToaster');
  
    component.onDownloadClick();
  
    expect(dialogSpy).toHaveBeenCalledWith(DownloadPopupComponent, {
      data: {
        action: 'compList',
        msg: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.YOU_ARE_ABOUT',
        vinId: component.vin,
      },
      backdropClass: 'blur-background',
    });
  
    expect(downloadSpy).toHaveBeenCalledWith(
      component.selectedCustomerId,
      undefined,
      component.fleetId ? parseInt(component.fleetId, 10) : undefined,
      undefined,
      undefined,
      component.activeFilterStatus? component.activeFilterStatus : undefined,  
      component.selectedVehicleId,
    );
  
    expect(intercomSpy).toHaveBeenCalledWith(
      'COMMON.SUCCESS',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DOWNLOADED_SUCCESSFULLY',
      TOASTER_TYPES.SUCCESS
    );
  });
  
  it('should handle error when downloadVehicleComponentsInExcelUsingGET returns 404 with Blob', fakeAsync(() => {
    const errorBlob = new Blob([JSON.stringify({ detail: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.ERROR_MESSAGE' })], { type: 'application/json' });
    const errorResponse = { status: 404, error: errorBlob };
  
    spyOn(dialog, 'open').and.returnValue({
      afterClosed: () => of(true),
    } as MatDialogRef<DownloadPopupComponent>);
  
    spyOn(vehicleResourceService, 'downloadVehicleComponentsInExcelUsingGET').and.returnValue(throwError(errorResponse));
  
    const translateSpy = spyOn(component['translateService'], 'instant').and.callFake((key: string) => key);
    const intercomSpy = spyOn(component['intercom'], 'showToaster');
  
    component.onDownloadClick();
  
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
    expect(routerSpy).toHaveBeenCalledWith(['/screens/trip-mgmt/vehicle-monitoring/test-vin/test-fleet-id']);
  
    component.searchTextVin = null;
    component.onBackClick();
    expect(routerSpy).toHaveBeenCalledTimes(2);
    expect(routerSpy).toHaveBeenCalledWith(['/screens/trip-mgmt/vehicle-monitoring/fleet/test-fleet-id']);
  
    component.fleetId = null;
    component.onBackClick();
    expect(routerSpy).toHaveBeenCalledTimes(3);
    expect(routerSpy).toHaveBeenCalledWith(['screens/trip-mgmt/vehicle-monitoring']);
  });


});
