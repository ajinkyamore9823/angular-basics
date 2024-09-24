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
    expect(component.filteredComponents).toEqual(vehicleResponse.componentDetailsDTO);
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
