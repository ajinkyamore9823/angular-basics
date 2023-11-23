import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SnackBarService } from 'common-lib';
import { Router } from '@angular/router';
import { VehiclesUpdateDataService } from 'projects/api-lib/src/api/vehiclesUpdateData.service';
import { TriggerUpdateServiceForVehicleService } from 'projects/api-lib/src/api/triggerUpdateServiceForVehicle.service';
import { CurrentStatusOfUpdateForVehicleService } from 'projects/api-lib/src/api/currentStatusOfUpdateForVehicle.service';
import { CheckPackageUpdateServiceForVehicleService } from 'projects/api-lib/src/api/checkPackageUpdateServiceForVehicle.service';
import { RouterTestingModule } from '@angular/router/testing';
import { VehicleOtaListComponent } from './vehicle-ota-list.component';

describe('VehicleOtaListComponent', () => {
  let component: VehicleOtaListComponent;
  let fixture: ComponentFixture<VehicleOtaListComponent>;

  beforeEach(() => {
    const snackBarServiceStub = () => ({
      openSnackBar: (string, string1) => ({})
    });
    const routerStub = () => ({ navigate: (array, object) => ({}) });
    const vehiclesUpdateDataServiceStub = () => ({
      getAllVehicleUpdates: (pageIndex, pageSize, array, string) => ({
        subscribe: f => ({})
      })
    });
    const triggerUpdateServiceForVehicleServiceStub = () => ({
      changeUpdateStatus: body => ({ subscribe: f => f({}) })
    });
    const currentStatusOfUpdateForVehicleServiceStub = () => ({
      getUpdateStatus: (vehicle_id, string) => ({ subscribe: f => f({}) })
    });
    const checkPackageUpdateServiceForVehicleServiceStub = () => ({
      getAllUpdatePkg: (vehicle_id, string) => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [VehicleOtaListComponent],
      providers: [
        { provide: SnackBarService, useFactory: snackBarServiceStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: VehiclesUpdateDataService,
          useFactory: vehiclesUpdateDataServiceStub
        },
        {
          provide: TriggerUpdateServiceForVehicleService,
          useFactory: triggerUpdateServiceForVehicleServiceStub
        },
        {
          provide: CurrentStatusOfUpdateForVehicleService,
          useFactory: currentStatusOfUpdateForVehicleServiceStub
        },
        {
          provide: CheckPackageUpdateServiceForVehicleService,
          useFactory: checkPackageUpdateServiceForVehicleServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(VehicleOtaListComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`infoCardOpen has default value`, () => {
    expect(component.infoCardOpen).toEqual(false);
  });

  it(`isLoading has default value`, () => {
    expect(component.isLoading).toEqual([]);
  });

  it(`initialStatus has default value`, () => {
    expect(component.initialStatus).toEqual(`Update Not Triggered`);
  });

  it(`intermediateState has default value`, () => {
    expect(component.intermediateState).toEqual([
      `Update Not Started`,
      `User Accepted Download`,
      `User Accepted Update`,
      `Invalid Update Package`,
      `Invalid Manifest`,
      `DD Schema Mismatch`,
      `Update Package Missing`,
      `ECU Inital Check Started`,
      `ECU Inital Check Completed`,
      `ECU Flashing Started`,
      `ECU Flashing Completed`
    ]);
  });

  it(`successStates has default value`, () => {
    expect(component.successStates).toEqual([`Update Successful`]);
  });

  it(`failedStates has default value`, () => {
    expect(component.failedStates).toEqual([
      `Update Failed`,
      `Update Cancelled`,
      `User Cancelled Update`
    ]);
  });

  it(`onCurrentPage has default value`, () => {
    expect(component.onCurrentPage).toEqual(true);
  });

  it(`length has default value`, () => {
    expect(component.length).toEqual(10);
  });

  it(`pageSize has default value`, () => {
    expect(component.pageSize).toEqual(4);
  });

  it(`pageSizeOptions has default value`, () => {
    expect(component.pageSizeOptions).toEqual([4, 8, 12]);
  });

  it(`pageIndex has default value`, () => {
    expect(component.pageIndex).toEqual(0);
  });

  it(`totalPages has default value`, () => {
    expect(component.totalPages).toEqual(0);
  });

  it(`currentPage has default value`, () => {
    expect(component.currentPage).toEqual(0);
  });

  it('ngOnInit', () => {
      spyOn(component, 'ngOnInit').and.callThrough();
      component.getVehiclesWithUpdatesAvailable();
      component.ngOnInit();
      expect(component.ngOnInit).toBeTruthy();
  });

  it('pageEvent', () => {
    spyOn(component, 'pageEvent').and.callThrough();
    component.pageEvent('');
    expect(component.pageEvent).toHaveBeenCalled();
  });

  it('ngOnDestroy', () => {
    spyOn(component, 'ngOnDestroy').and.callThrough();
    component.ngOnDestroy();
    expect(component.ngOnDestroy).toHaveBeenCalled();
  });

  it('closePopup', () => {
    spyOn(component, 'closePopup').and.callThrough();
    component.closePopup();
    expect(component.closePopup).toHaveBeenCalled();
  });

  // it('navigateToMaps', () => {
  //   spyOn(component, 'navigateToMaps').and.callThrough();
  //   component.navigateToMaps('');
  //   expect(component.navigateToMaps).toHaveBeenCalled();
  // });

  // it('updateInfo', () => {
  //   spyOn(component, 'updateInfo').and.callThrough();
  //   component.updateInfo('');
  //   expect(component.updateInfo).toHaveBeenCalled();
  // });

  it('getVehicleUpdateStatus', () => {
    spyOn(component, 'getVehicleUpdateStatus').and.callThrough();
    component.getVehicleUpdateStatus('');
    expect(component.getVehicleUpdateStatus).toHaveBeenCalled();
  });

  // it('checkUpdateStatus', () => {
  //   spyOn(component, 'checkUpdateStatus').and.callThrough();
  //   component.checkUpdateStatus();
  //   expect(component.checkUpdateStatus).toHaveBeenCalled();
  // });

  it('updatePackage', () => {
    spyOn(component, 'updatePackage').and.callThrough();
    component.updatePackage('');
    expect(component.updatePackage).toHaveBeenCalled();
  });

  it('getVehiclesWithUpdatesAvailable', () => {
    spyOn(component, 'getVehiclesWithUpdatesAvailable').and.callThrough();
    component.getVehiclesWithUpdatesAvailable();
    expect(component.getVehiclesWithUpdatesAvailable).toHaveBeenCalled();
  });
});
