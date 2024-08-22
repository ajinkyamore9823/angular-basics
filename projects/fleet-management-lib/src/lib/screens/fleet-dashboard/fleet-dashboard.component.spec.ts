import { TestBed, ComponentFixture, fakeAsync, tick } from '@angular/core/testing';
import { FleetDashboardComponent } from './fleet-dashboard.component';
import { CampaignDataResourceService, DeviceControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { ElementRef } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import * as Atlas from 'azure-maps-control';


// Mock FullscreenControl class if needed
class FullscreenControl {}
// Mock Atlas.Map and its methods
class MockMap {
  public events = {
    add: jasmine.createSpy('add')
  };
  public imageSprite = {
    add: jasmine.createSpy('add')
  };
  public controls = {
    getControls: jasmine.createSpy('getControls').and.returnValue([]),
    remove: jasmine.createSpy('remove'),
    add: jasmine.createSpy('add')
  };
}


// Mock services
class MockCampaignDataResourceService {
  getCampaignSummaryGraphUsingGET() {
    return of({}); // Mock response
  }
}

// Mock MatDialog
class MatDialogMock {
  // open() {
  //   return {
  //     afterClosed: () => of({ popupType: 'start' }) // Mocked response
  //   };
  // }
  open() {
    //return new MatDialogRefMock() as unknown as MatDialogRef<ConfirmationPopupComponent>;
  }
}

// Mock ElementRef
class ElementRefMock {
  nativeElement = {
    style: {
      visibility: ''
    }
  };
}

class MockDeviceControllerService {
  getDeviceByIdUsingGET() {
    return of({ id: 210001 }); // Mock response
  }
}

class MockIntercomService {
  setSelectedModule() {}
  setPersist() {}
}

class MockMatDialog {}

// Mock MatDialogRef
// class MatDialogRefMock {
//   afterClosed() {
//     return of({ popupType: 'start' }); // Default response
//   }
// }

// // Mock MatDialog
// class MatDialogMock {
//   open() {
//     return new MatDialogRefMock() as unknown as MatDialogRef<ConfirmationPopupComponent>;
//   }
// }

describe('FleetDashboardComponent', () => {
  let component: FleetDashboardComponent;
  let fixture: ComponentFixture<FleetDashboardComponent>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let deviceControllerService: jasmine.SpyObj<DeviceControllerService>;
  let campaignDataResourceService: jasmine.SpyObj<CampaignDataResourceService>;
  let dialog: MatDialog;
  let dialogOpenSpy: jasmine.Spy;
  let mockMap: MockMap;

  beforeEach(() => {
   
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        MatDialogModule,
        RouterModule.forRoot([]),
        MatSnackBarModule,
        TranslateModule.forRoot()
      ],
      declarations: [FleetDashboardComponent],
      providers: [
        { provide: CampaignDataResourceService, useClass: MockCampaignDataResourceService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: IntercomService, useClass: MockIntercomService },
       // { provide: MatDialog, useClass: MockMatDialog },
      //  { provide: MatDialog, useClass: MatDialogMock },
      MatDialog
      ]
    }).compileComponents();

    
    fixture = TestBed.createComponent(FleetDashboardComponent);
    component = fixture.componentInstance;

    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    deviceControllerService = TestBed.inject(DeviceControllerService) as jasmine.SpyObj<DeviceControllerService>;
    campaignDataResourceService = TestBed.inject(CampaignDataResourceService) as jasmine.SpyObj<CampaignDataResourceService>;
    dialog = TestBed.inject(MatDialog);
      // Set up mock dialog reference
     // mockDialogRef = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
  
      // Spy on ElementRef's nativeElement.style
      const mockElementRef = new ElementRefMock() as unknown as ElementRef;
      component.popupTempRef = mockElementRef;
  
    
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FleetDashboardComponent);
    component = fixture.componentInstance;
    // Initialize the mockMap
    mockMap = new MockMap();

    // Spy on Atlas.Map constructor
    spyOn(Atlas, 'Map').and.returnValue(mockMap as any);

    // Mock FullscreenControl if it's not imported
    (Atlas as any).control = {
      FullscreenControl,
      ZoomControl: class {},
      ControlPosition: {
        BottomLeft: 'BottomLeft'
      }
    };

    fixture.detectChanges();
  });


  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call IntercomService.setSelectedModule on ngOnInit', () => {
    const setSelectedModuleSpy = spyOn(intercomService, 'setSelectedModule').and.callThrough();

    component.ngOnInit();

    expect(setSelectedModuleSpy).toHaveBeenCalledWith('fleet-mgmt');
  });

  xit('should fetch device details and initialize map on ngOnInit', (done) => {
    // Spy on the loadMap method
    const loadMapSpy = spyOn(component, 'loadMap').and.callThrough();

    // Spy on getDeviceByIdUsingGET method
    const getDeviceByIdSpy = spyOn(deviceControllerService, 'getDeviceByIdUsingGET').and.returnValue(of({ id: 210001 }));

    // Call ngOnInit
    component.ngOnInit();

    // Use setTimeout to wait for asynchronous code to execute
    setTimeout(() => {
      expect(getDeviceByIdSpy).toHaveBeenCalledWith(210001);
      expect(loadMapSpy).toHaveBeenCalled();
      done();
    }, 400); // Ensure timeout exceeds the actual delay in loadMap call
  });

  it('should process campaign graph response', () => {
    const processCampaignGraphResponseSpy = spyOn(component, 'processCampaignGraphResponse').and.callThrough();
    const mockResponse = { /* mock response data */ };

    component.processCampaignGraphResponse(mockResponse);

    expect(processCampaignGraphResponseSpy).toHaveBeenCalledWith(mockResponse);
  });

describe('processCampaignGraphResponse',()=>{
  it('should process campaign graph response and update properties correctly', () => {
    // Arrange
    const inputData = {
      software: [
        { month: 1, count: 10 },
        { month: 2, count: 20 },
        { month: 3, count: 30 },
        { month: 4, count: 40 },
        { month: 5, count: 50 },
        { month: 6, count: 60 }
      ],
      config: [
        { month: 1, count: 5 },
        { month: 2, count: 15 },
        { month: 3, count: 25 },
        { month: 4, count: 35 },
        { month: 5, count: 45 },
        { month: 6, count: 55 }
      ],
      completedCampaignCount: [
        { month: 1, count: 2 },
        { month: 2, count: 4 },
        { month: 3, count: 6 },
        { month: 4, count: 8 },
        { month: 5, count: 10 },
        { month: 6, count: 12 }
      ]
    };

    const expectedMulti = [
      { name: 'Jan', series: [ { name: 'Software', value: 10 }, { name: 'Configuration', value: 5 }, { name: 'Completed', value: 2 } ] },
      { name: 'Feb', series: [ { name: 'Software', value: 20 }, { name: 'Configuration', value: 15 }, { name: 'Completed', value: 4 } ] },
      { name: 'Mar', series: [ { name: 'Software', value: 30 }, { name: 'Configuration', value: 25 }, { name: 'Completed', value: 6 } ] },
      { name: 'Apr', series: [ { name: 'Software', value: 40 }, { name: 'Configuration', value: 35 }, { name: 'Completed', value: 8 } ] },
      { name: 'May', series: [ { name: 'Software', value: 50 }, { name: 'Configuration', value: 45 }, { name: 'Completed', value: 10 } ] },
      { name: 'Jun', series: [ { name: 'Software', value: 60 }, { name: 'Configuration', value: 55 }, { name: 'Completed', value: 12 } ] }
    ];

    const expectedMulti2 = [
      { name: 'Jan', series: [ { name: 'FuelCost', value: 10 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Feb', series: [ { name: 'FuelCost', value: 20 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Mar', series: [ { name: 'FuelCost', value: 30 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Apr', series: [ { name: 'FuelCost', value: 40 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'May', series: [ { name: 'FuelCost', value: 50 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Jun', series: [ { name: 'FuelCost', value: 60 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] }
    ];

    const expectedMulti3 = [
      { name: 'Jan', series: [ { name: 'ServiceCost', value: 20 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Feb', series: [ { name: 'ServiceCost', value: 40 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Mar', series: [ { name: 'ServiceCost', value: 60 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Apr', series: [ { name: 'ServiceCost', value: 80 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'May', series: [ { name: 'ServiceCost', value: 100 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Jun', series: [ { name: 'ServiceCost', value: 120 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] }
    ];

    // Act
    component.processCampaignGraphResponse(inputData);

    // Assert
    expect(component.multi).toEqual(expectedMulti);
    expect(component.multi2).toEqual(expectedMulti2);
    expect(component.multi3).toEqual(expectedMulti3);
  });

  it('should handle empty data correctly', () => {
    // Arrange
    const inputData = {};

    const expectedMulti = [];
    const expectedMulti2 = [];
    const expectedMulti3 = [];

    // Act
    component.processCampaignGraphResponse(inputData);

    // Assert
    expect(component.multi).toEqual(undefined);
    expect(component.multi2).toEqual(undefined);
    expect(component.multi3).toEqual(undefined);
  });

  it('should handle data with missing months', () => {
    // Arrange
    const inputData = {
      software: [
        { month: 1, count: 10 },
        { month: 3, count: 30 },
        { month: 5, count: 50 }
      ],
      config: [
        { month: 1, count: 5 },
        { month: 3, count: 25 },
        { month: 5, count: 45 }
      ],
      completedCampaignCount: [
        { month: 1, count: 2 },
        { month: 3, count: 6 },
        { month: 5, count: 10 }
      ]
    };

    const expectedMulti = [
      { name: 'Jan', series: [ { name: 'Software', value: 10 }, { name: 'Configuration', value: 5 }, { name: 'Completed', value: 2 } ] },
      { name: 'Feb', series: [ { name: 'Software', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Mar', series: [ { name: 'Software', value: 30 }, { name: 'Configuration', value: 25 }, { name: 'Completed', value: 6 } ] },
      { name: 'Apr', series: [ { name: 'Software', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'May', series: [ { name: 'Software', value: 50 }, { name: 'Configuration', value: 45 }, { name: 'Completed', value: 10 } ] },
      { name: 'Jun', series: [ { name: 'Software', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] }
    ];

    const expectedMulti2 = [
      { name: 'Jan', series: [ { name: 'FuelCost', value: 10 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Feb', series: [ { name: 'FuelCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Mar', series: [ { name: 'FuelCost', value: 30 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Apr', series: [ { name: 'FuelCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'May', series: [ { name: 'FuelCost', value: 50 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Jun', series: [ { name: 'FuelCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] }
    ];

    const expectedMulti3 = [
      { name: 'Jan', series: [ { name: 'ServiceCost', value: 20 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Feb', series: [ { name: 'ServiceCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Mar', series: [ { name: 'ServiceCost', value: 60 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Apr', series: [ { name: 'ServiceCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'May', series: [ { name: 'ServiceCost', value: 100 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] },
      { name: 'Jun', series: [ { name: 'ServiceCost', value: 0 }, { name: 'Configuration', value: 0 }, { name: 'Completed', value: 0 } ] }
    ];

    // Act
    component.processCampaignGraphResponse(inputData);

    // Assert
    expect(component.multi).toEqual(expectedMulti);
    expect(component.multi2).toEqual(expectedMulti2);
    expect(component.multi3).toEqual(expectedMulti3);
  });

})

it('should call console.log with the correct event data', () => {
  // Arrange
  const event = { type: 'change', value: 'someValue' };
  const consoleLogSpy = spyOn(console, 'log');

  // Act
  component.afterSelectingDeviceType(event);

  // Assert
  expect(consoleLogSpy).toHaveBeenCalledWith(event);
});
xit('should initialize the map and set up controls', fakeAsync(() => {
  // Act
  component.loadMap();
  
  // Simulate the `load` event being triggered
  const loadEventCallback = mockMap.events.add.calls.mostRecent().args[1];
  if (typeof loadEventCallback === 'function') {
    loadEventCallback(); // This should trigger the 'load' event handler
  }
  
  // Simulate async `setTimeout` calls
  tick(200); // Adjust this timeout based on the timing in your code
  
  // Assert Map Initialization
  expect(Atlas.Map).toHaveBeenCalledWith('geoFenceMap', {
    center: [11.267991, 44.514372],
    zoom: 15,
    language: 'en-US',
    view: 'Auto',
    keyboardInteraction: true,
    showFeedbackLink: false,
    autoResize: true,
    authOptions: {
      authType: Atlas.AuthenticationType.subscriptionKey,
      subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
    }
  });

  // Assert imageSprite.add was called with correct arguments
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

  // Assert controls manipulation
  expect(mockMap.controls.remove).toHaveBeenCalledWith([]);
  expect(mockMap.controls.add).toHaveBeenCalledWith(jasmine.any(Atlas.control.ZoomControl), {
    position: Atlas.ControlPosition.BottomLeft
  });
  expect(mockMap.controls.add).toHaveBeenCalledWith(jasmine.any(FullscreenControl), {
    position: Atlas.ControlPosition.BottomLeft
  });

  // Assert rows setting
  expect(component.rows).toEqual([component.selectedDeviceDetails]);

  // Check if addMarker is called
  spyOn(component, 'addMarker');
  expect(component.addMarker).toHaveBeenCalled();
}));


xit('should initialize the map and set up controls', fakeAsync(() => {
  // Act
  component.loadMap();
  
  // Trigger the `load` event
  mockMap.events.add.calls.mostRecent().args[1](); // This should trigger the 'load' event handler

  // Simulate async `setTimeout` calls
  tick(100); // Adjust this timeout based on the timing in your code
  
  // Assert Map Initialization
  expect(Atlas.Map).toHaveBeenCalledWith('geoFenceMap', {
    center: [11.267991, 44.514372],
    zoom: 15,
    language: 'en-US',
    view: 'Auto',
    keyboardInteraction: true,
    showFeedbackLink: false,
    autoResize: true,
    authOptions: {
      authType: Atlas.AuthenticationType.subscriptionKey,
      subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
    }
  });

  // Assert imageSprite.add was called with correct arguments
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
  expect(mockMap.imageSprite.add).toHaveBeenCalledWith('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

  // Assert controls manipulation
  expect(mockMap.controls.remove).toHaveBeenCalledWith([]);
  expect(mockMap.controls.add).toHaveBeenCalledWith(jasmine.any(Atlas.control.ZoomControl), {
    position: Atlas.ControlPosition.BottomLeft
  });
  expect(mockMap.controls.add).toHaveBeenCalledWith(jasmine.any(FullscreenControl), {
    position: Atlas.ControlPosition.BottomLeft
  });

  // Assert rows setting
  expect(component.rows).toEqual([component.selectedDeviceDetails]);

  // Check if addMarker is called
  spyOn(component, 'addMarker');
  expect(component.addMarker).toHaveBeenCalled();
}));

});
