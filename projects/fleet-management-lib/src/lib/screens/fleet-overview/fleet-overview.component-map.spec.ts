import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FleetOverviewComponent } from './fleet-overview.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';
import { CampaignDataResourceService, DeviceControllerService, FleetResourceService,UserResourceService } from 'api-lib';
import { of } from 'rxjs';
import { OverlayPositionBuilder, Overlay, OverlayModule } from '@angular/cdk/overlay';
import { InjectionToken } from "@angular/core";
import {
    MAT_DIALOG_DATA,
    MatDialog,
    MatDialogRef,
  } from "@angular/material/dialog";
import { MatSnackBar } from '@angular/material/snack-bar';
import {
    ErrorHandlingService,
    IntercomService,
    SnackBarService,
    TOASTER_TYPES,
  } from "common-lib";
  import * as Atlas from 'azure-maps-control';
import { By } from '@angular/platform-browser';

// Mock implementation for Azure Maps
const mockAdd = jasmine.createSpy('add');
const mockRemove = jasmine.createSpy('remove');
const mockGetControls = jasmine.createSpy('getControls').and.returnValue([]);
const mockImageSpriteAdd = jasmine.createSpy('add');
const mockControlsAdd = jasmine.createSpy('add');

class MockMap {
  public events = {
    add: mockAdd
  };
  public imageSprite = {
    add: mockImageSpriteAdd
  };
  public controls = {
    getControls: mockGetControls,
    remove: mockRemove,
    add: mockControlsAdd
  };

  constructor() {
    // Mock implementation can be enhanced based on needs
  }
}


  
// Mock services
class MockCampaignDataResourceService {
    getCampaignSummaryGraphUsingGET(year: number) {
      return of([]); // Mock response
    }
  }
  
  class MockDeviceControllerService {
    getDeviceListUsingGET() {
      return of([{ id: 1, name: 'Device1' }]);
  }
  }

  class MockIntercomService {
    setSelectedModule(module: string) {}
    setPersist(key: string, value: any) {}
    getISub(key: string) {
      return of({ customerId: 123 }); // Mock response
    }
  }

class MockFleetResourceService {
    getAllFleetDetailsUsingGET = jasmine.createSpy('getAllFleetDetailsUsingGET')
    .and.returnValue(of({})); // Default mock response  
    getFuelCostByFleetIdUsingGET = jasmine.createSpy('getFuelCostByFleetIdUsingGET')
    .and.returnValue(of({})); // Default mock response  
    getServiceCostByFleetIdUsingGET = jasmine.createSpy('getServiceCostByFleetIdUsingGET')
    .and.returnValue(of({})); // Default mock response 
    getAllVehiclePerformanceDetailsByFleetIdUsingGET = jasmine.createSpy('getAllVehiclePerformanceDetailsByFleetIdUsingGET')
    .and.returnValue(of({})); // default mock response 
    getPredictiveAnalyticsByFleetIdUsingGET = jasmine.createSpy('getPredictiveAnalyticsByFleetIdUsingGET')
    .and.returnValue(of({}));
    getTripsAndDistanceUsingGET = jasmine.createSpy('getTripsAndDistanceUsingGET')
    .and.returnValue(of({}));
    getAllVehicleHealthByFleetIdUsingGET = jasmine.createSpy('getAllVehicleHealthByFleetIdUsingGET')
    .and.returnValue(of({}));
    getSortedActiveFaultsByFleetIdUsingGET= jasmine.createSpy('getSortedActiveFaultsByFleetIdUsingGET')
    .and.returnValue(of({}));
    getLocationByFleetIdUsingGET = jasmine.createSpy('getLocationByFleetIdUsingGET')
    .and.returnValue(of({}));
  }

  class MockUserResourceService {
    getQuickLinksUsingGET() {
      return of([
        { name: 'Link1', url: 'http://link1.com' },
        { name: 'Link2', url: 'http://link2.com' }
      ]); // Mock response
    }
    // Mock methods if necessary
  }

    // Mock FullscreenControl if it's part of Atlas
// Mock FullscreenControl if it's part of Atlas but not directly accessible
// class MockFullscreenControl {
//     constructor(options: any) {}
//   }

// Declare FullscreenControl globally if not importable directly
//declare let FullscreenControl: any;
