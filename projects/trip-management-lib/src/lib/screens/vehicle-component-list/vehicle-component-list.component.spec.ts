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
