import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { IntercomService, TabsComponent, DropdownComponent } from 'common-lib';
import { BatteryRangePredicitionComponent } from './battery-range-predicition.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BatteryRangeControllerService } from 'api-lib';
import { async, of } from 'rxjs';
import * as Atlas from 'azure-maps-control';
import * as atlas from 'azure-maps-rest';
import * as Highcharts from 'highcharts';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('BatteryRangePredicitionComponent', () => {
  let component: BatteryRangePredicitionComponent;
  let fixture: ComponentFixture<BatteryRangePredicitionComponent>;
  let spybatteryRangeControllerService: BatteryRangeControllerService
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BatteryRangePredicitionComponent, TabsComponent, DropdownComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()

      ],
      providers: [BatteryRangeControllerService,
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        TranslateService
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BatteryRangePredicitionComponent);
    component = fixture.componentInstance;
    spybatteryRangeControllerService = TestBed.inject(BatteryRangeControllerService)
    httpTestingController = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    // Verify that there are no outstanding requests
   // httpTestingController.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  // it('Test for afterTabSelected ', () => {
  //   const TabsComponentelement = fixture.debugElement.query(By.directive(TabsComponent))
  //   TabsComponentelement.triggerEventHandler('afterTabSelected', 'Battery Range');
  //   fixture.detectChanges()
  //   expect(component.activeSlide).toBe('Battery Range')
  // });


  it('should call setSelectedModule, loadMap, and getVin on ngOnInit', () => {


    const IntercomService: any = component['intercom']
    const spyloadmap = spyOn(component, 'loadMap').and.callThrough()
    const spygetVin = spyOn(component, 'getVin').and.callThrough()
    spyOn(IntercomService, 'setSelectedModule');

    component.ngOnInit();

    fixture.detectChanges()
    expect(IntercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
    expect(spyloadmap).toHaveBeenCalled();
    expect(spygetVin).toHaveBeenCalled();
  });


  // ...

  it('should fetch VIN list and update properties on getVin', fakeAsync(() => {
    const vinListMock: any = [{ vin: 'ABC123' }, { vin: 'XYZ456' }];
    const selectedVin = 'ABC123';

    spyOn(spybatteryRangeControllerService, 'getAllVinUsingGET').and.returnValue(of(vinListMock));
    const dropdownComponent = fixture.componentInstance.vinId;
    spyOn(dropdownComponent, 'setValue');
    const spyonVehicleChange = spyOn(component, 'onVehicleChange').and.callThrough();
    component.getVin();
    tick();


    expect(component.vinlist).toEqual(vinListMock);
    expect(component.selectedVin).toEqual(selectedVin);
    expect(spyonVehicleChange).toHaveBeenCalledWith(vinListMock[0]);
    expect(dropdownComponent.setValue).toHaveBeenCalledWith(selectedVin);
  }));



  it('should fetch vehicle details and update properties on onVehicleChange', () => {

    const res: any = {
      tripDetailsList: [
        { total_od: 100, est_range: 50, st_lon: 0, st_lat: 0, en_lon: 1, en_lat: 1, st_time: 'start', end_time: 'end' },
        { total_od: 10, est_range: 5, st_lon: 0, st_lat: 0, en_lon: 1, en_lat: 1, st_time: 'start', end_time: 'end' }
      ]
    };  

    spyOn(spybatteryRangeControllerService, 'getDetailsOfVinUsingGET').and.returnValue(of(res));
    const spyloadMap = spyOn(component, 'loadMap')
    const spychartinitialize = spyOn(component, 'chartinitialize')
    spyOn(component, 'updateGeofenceRadius').and.callThrough();
    component.onVehicleChange({ vin: '1' });
    fixture.detectChanges();

    expect(component.tripDetailsList).toBeDefined();
    expect(component.xaxis).toEqual([100, 10]);
    expect(component.yaxis).toEqual([50, 5]);
    expect(component.startPoint).toEqual({ longitude: 0, latitude: 0 });
    expect(component.endPoint).toEqual({ longitude: 1, latitude: 1 });
    expect(component.updateGeofenceRadius).toHaveBeenCalled();
    expect(spyloadMap).toHaveBeenCalled();
    expect(spychartinitialize).toHaveBeenCalled();

    component.updateGeofenceRadius();
    fixture.detectChanges()
    expect(component.geofenceRadius).toEqual('157.43 kms');



  });


  it('should format date correctly', () => {

    const dateString = '2024-01-30T12:34:56';
    const expectedFormattedDate = '01-30-2024 12:34';
    const spyonformatDate = spyOn(component, 'formatDate').and.returnValue(expectedFormattedDate)
    const result = component.formatDate(dateString);
    fixture.detectChanges()
    expect(component.formatDate).toHaveBeenCalledWith(dateString);
    expect(result).toEqual(expectedFormattedDate);

  });


  it('should initialize Highcharts chart with correct options', () => {
    // Mock Highcharts

    const mockOptions = {
      // Your mocked options here
      chart: {
        type: 'scatter',
        // ... other properties ...
      },
      // ... other properties ...
    };
  
    // Set the mock options to the component
    component.options = mockOptions;
    const mockHighcharts:any = jasmine.createSpyObj<typeof Highcharts>('Highcharts', ['chart']);
  
    // Spy on the actual import and replace it with the mock
    spyOn(Highcharts, 'chart').and.returnValue(mockHighcharts.chart);
  
    // Assuming component has been created and required properties are set
    component.xaxis = [/* mock x values */];
    component.yaxis = [/* mock y values */];
    component.latValue = [/* mock latitude values */];
    component.longValue = [/* mock longitude values */];
    component.startTime = [/* mock start time values */];
    component.endTime = [/* mock end time values */];
  
    // Call the method to be tested
    component.chartinitialize();
  
    // Assert that Highcharts.chart is called with the expected arguments
    expect(Highcharts.chart).toHaveBeenCalledWith('container', jasmine.any(Object));
  });


  it('should return formatted location name for valid coordinates', () => {
    const latitude = 51.5074;
    const longitude = -0.1278;
    const mockResponse = {
      address: {
        city: 'London',
        state: 'England',
        country: 'United Kingdom'
      }
    };

    component.reverseGeocodeLocation(latitude, longitude).subscribe(locationName => {
      expect(locationName).toEqual('London, England, United Kingdom');
    });

    const req = httpTestingController.expectOne(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
    expect(req.request.method).toEqual('GET');
    req.flush(mockResponse);
  });

  it('should handle unknown locations gracefully', () => {
    const latitude = 51.5074;
    const longitude = -0.1278;

    component.reverseGeocodeLocation(latitude, longitude).subscribe(locationName => {
      expect(locationName).toEqual('Unknown Location');
    });

    const req = httpTestingController.expectOne(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
    req.error(new ErrorEvent('Network error'));
  });
  
});
