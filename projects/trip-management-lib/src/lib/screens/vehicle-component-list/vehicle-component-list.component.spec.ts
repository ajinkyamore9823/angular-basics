import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateFakeLoader, TranslateLoader } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { VehicleComponentListComponent } from './vehicle-component-list.component';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { VehicleResourceService } from 'api-lib';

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
  params = of({});
  snapshot = { params: {} };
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
    component.selectedVehicle = { vehicleId: 'test-vehicle-id' };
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
    const mockResponse = {
      componentDetailsDTO: [
        { componentName: 'Brake Pad', status: 'active', remainingLifePercentage: 50, remainingMiles: 3000, version: 'v1', vin: '1N4AL11D96C260042' },
        { componentName: 'Oil Filter', status: 'inactive', remainingLifePercentage: 30, remainingMiles: 1500, version: 'v2', vin: '1N4AL11D96C260042' }
      ]
    };

    spyOn(vehicleResourceService, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(of(mockResponse));
    component.fetchComponentData();

    expect(vehicleResourceService.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledWith('test-customer-id', 8, undefined, undefined, undefined);
    expect(component.components).toEqual([
      { name: 'Brake Pad', status: 'active', remainingLife: 50, remainingMiles: 3000, version: 'v1', vin: '1N4AL11D96C260042' },
      { name: 'Oil Filter', status: 'inactive', remainingLife: 30, remainingMiles: 1500, version: 'v2', vin: '1N4AL11D96C260042' }
    ]);
    expect(component.filteredComponents).toEqual(component.components);
    expect(component.vin).toBe('1N4AL11D96C260042');
  });

  it('should handle error when fetching component data', () => {
    const consoleErrorSpy = spyOn(console, 'error');
    spyOn(vehicleResourceService, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(throwError('Error fetching vehicle components'));
    component.fetchComponentData();

    expect(consoleErrorSpy).toHaveBeenCalledWith('Error fetching vehicle components:', 'Error fetching vehicle components');
    expect(component.components).toEqual([]);
    expect(component.filteredComponents).toEqual([]);
  });

  it('should sort components alphabetically when ALPHABETICAL_ORDER is active', () => {
    component.activeSortBy = component.ALPHABETICAL_ORDER;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
    ]);
  });

  it('should sort components by remaining life low to high when RUL_LOW is active', () => {
    component.activeSortBy = component.RUL_LOW;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
    ]);
  });

  it('should sort components by remaining life high to low when RUL_HIGH is active', () => {
    component.activeSortBy = component.RUL_HIGH;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
    ]);
  });

  it('should sort components by version low to high when VERSION_LOW is active', () => {
    component.activeSortBy = component.VERSION_LOW;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
    ]);
  });

  it('should sort components by version high to low when VERSION_HIGH is active', () => {
    component.activeSortBy = component.VERSION_HIGH;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
    ]);
  });

  it('should default to alphabetical sort if no valid sort option is active', () => {
    component.activeSortBy = null;
    component.sortData();

    expect(component.filteredComponents).toEqual([
      { name: 'Air Filter', remainingLife: 70, version: 'v3' },
      { name: 'Brake Pad', remainingLife: 50, version: 'v2' },
      { name: 'Oil Filter', remainingLife: 30, version: 'v1' },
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

  it('should open DownloadPopupComponent with correct data and backdrop class on onDownloadClick', () => {
    const dialogRef = {
      afterClosed: () => of({}),
    } as MatDialogRef<DownloadPopupComponent>;

    const dialogSpy = spyOn(dialog, 'open').and.returnValue(dialogRef);
    const afterClosedSpy = spyOn(dialogRef.afterClosed(), 'subscribe').and.callThrough();

    component.onDownloadClick();

    expect(dialogSpy).toHaveBeenCalledWith(DownloadPopupComponent, {
      data: {
        action: 'compList',
        msg: 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.YOU_ARE_ABOUT',
        vinId: '1N4AL11D96C260042'
      },
      backdropClass: 'blur-background'
    });
  });

  it('should navigate to vehicle-monitoring on back click', () => {
    component.onBackClick();
    expect(router.navigate).toHaveBeenCalledWith(['screens/trip-mgmt/vehicle-monitoring']);
  });

});
