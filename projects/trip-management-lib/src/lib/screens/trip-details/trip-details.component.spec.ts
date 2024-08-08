import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackVehicleControllerService, TripSessionControllerService, VehicleResourceService } from 'api-lib';
import { TripDetailsComponent } from './trip-details.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

const mockselectedtrip={
  tblVehicleModel:{model:'vehicle'},
  chassisNo:1234,
  vin:2345


}

const mockselectedVehicle: any = {
  "content": [
    {
      "vehicleId": 1,
      "chassisNo": "CHA-1AA-034",
      "createdAt": "2020-08-16T10:46:55.301+0000",
      "createdBy": null,
      "engineNo": "WVC-666666",
      "tags": {
        "images": [
          "https://asseticonstorage.blob.core.windows.net/iconcontainer/tiago.jpg"
        ]
      },
      "updatedAt": "2024-02-28T05:41:03.046+0000",
      "updatedBy": "mon_job_health",
      "vin": "MAAAVZ23J9Y59034",
      "operationalStatus": "In Operation",
      "faultStatus": "None",
      "tblManufacturer": {
        "createdAt": "2020-08-16T08:57:57.566+0000",
        "createdBy": "admin",
        "updatedAt": "2020-08-16T08:57:57.566+0000",
        "updatedBy": "jk",
        "isActive": true,
        "manufaturerId": 1,
        "manufacturerName": "TataMotors"
      },
      "isActive": true,
      "tblVehicleType": {
        "vehicleTypeId": 1,
        "createdAt": "2020-08-16T09:43:22.483+0000",
        "createdBy": null,
        "description": "car",
        "updatedAt": "2020-08-16T09:43:22.483+0000",
        "updatedBy": null,
        "vehicleType": "Car",
        "isActive": true,
        "tblVehicles": null
      },
      "tblVehicleModel": {
        "modelId": 1,
        "tblManufacturer": {
          "createdAt": "2020-08-16T08:57:57.566+0000",
          "createdBy": "admin",
          "updatedAt": "2020-08-16T08:57:57.566+0000",
          "updatedBy": "jk",
          "isActive": true,
          "manufaturerId": 1,
          "manufacturerName": "TataMotors"
        },
        "model": "i20",
        "make": "Hyundai",
        "year": 2015,
        "seats": 4,
        "capacity": 20,
        "noOfAxle": 4,
        "createdAt": "2020-09-09T04:25:44.005+0000",
        "createdBy": "root",
        "updatedAt": "2020-09-09T04:25:44.005+0000",
        "updatedBy": "root",
        "tblProtocol": {
          "protocolId": 1,
          "protocolName": "IOT",
          "createdAt": "2023-05-24T16:23:44.005+0000",
          "createdBy": "admin",
          "updatedBy": null,
          "updatedAt": null,
          "isActive": true
        }
      },
      "tblFabrication": null,
      "latitude": 18.64357,
      "longitude": 73.74782
    }
  ],
  "pageable": {
    "sort": {
      "sorted": true,
      "unsorted": false,
      "empty": false
    },
    "pageNumber": 0,
    "pageSize": 18,
    "offset": 0,
    "paged": true,
    "unpaged": false
  },
  "totalElements": 1,
  "totalPages": 1,
  "last": true,
  "first": true,
  "sort": {
    "sorted": true,
    "unsorted": false,
    "empty": false
  },
  "size": 18,
  "number": 0,
  "numberOfElements": 1,
  "empty": false
};

describe('TripDetailsComponent', () => {
  let component: TripDetailsComponent;
  let fixture: ComponentFixture<TripDetailsComponent>;
  let intecomspy:jasmine.SpyObj<IntercomService>
  let spyTrackVehicleControllerService :TrackVehicleControllerService
  let spyVehicleResourceService :VehicleResourceService
  beforeEach(async () => {
    intecomspy=jasmine.createSpyObj('IntercomService',['getPersist','setSelectedModule','setPersist'])
    await TestBed.configureTestingModule({
      declarations: [ TripDetailsComponent ],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()
        
      ],
      providers: [ TrackVehicleControllerService, TripSessionControllerService, VehicleResourceService,
        {provide:MatDialogRef, useValue:{}},
        {provide:MatSnackBar, useValue:{}},
        {provide:MatDialog, useValue:{}},
        {provide:MAT_DIALOG_DATA, useValue:{}},
        {provide:IntercomService, useValue: intecomspy},
        TranslateService
    ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripDetailsComponent);
    component = fixture.componentInstance;
    spyVehicleResourceService=TestBed.inject(VehicleResourceService)
    spyTrackVehicleControllerService=TestBed.inject(TrackVehicleControllerService)
    intecomspy.getPersist.and.returnValue(mockselectedtrip)
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });




  // it('should check redirectToTripDetails naviagte to screens/trip-mgmt/trip-details', () => {

  //   const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
  //   component.redirectToDriverscoreScreen()
  //   fixture.detectChanges();

  //   expect(navigateByUrlspy).toHaveBeenCalledWith(['/screens/driver-mgmt/driver-details']);

  // })



  // it('Test For  getVehicleUsingGET api sucesss  ', () => {
    
  //   const vehicleresource = spyOn(spyVehicleResourceService,'getVehicleUsingGET').and.returnValue(of(mockselectedVehicle))
  //   const spygetTripSessions =spyOn(component,'getTripSessions')
  //   component.onSelectItem(mockselectedVehicle.content[0])

  //    fixture.detectChanges()    
  //   expect(component.selectedTrip).toEqual(mockselectedVehicle.content[0])
  //   expect(spygetTripSessions).toHaveBeenCalled()
  // });



  // it('Test for API getTripSessions with Success', () => {
   
  //   const selectedVehicle = { vehicleId: '1' }; 

  //   const mocksession :any={
    
      
      
  //     vehicle:123,
  //     content: [{
  //     trackingSessionId:123,
  //     distance:"100.00",
  //     durationHours:1,
  //     avgSpeed:40,
  //     sessionStatus:'COMPLETED',
  //     sessionStartedAt:'Jan 1, 1970, 5:29:57 am',
  //     sessionEndedAt:'Jan 1, 1970, 5:29:57 am',
  //     'fuelConsumption': "20.55",
  //     'alerts': 4,
  //     'driverName': 'abc',
  //     'tripScore': 9,
  //     'stops':1,
  //     driverId:2,
  //     MaxSpeed:90,



  //   }]
  // }


  // const mocktracksession = [{
   
   
  //   'Distance in Km': mocksession.content[0].distance,
  //   'Duration in min': mocksession.content[0].durationHours,
  //   'Avg Speed kph': mocksession.content[0].avgSpeed,
  //   'trackingSessionId': mocksession.content[0].trackingSessionId,
  //   'Status': mocksession.content[0].sessionStatus,
  //   'Start Time': mocksession.content[0].sessionStartedAt,
  //   'End Time': mocksession.content[0].sessionEndedAt,
  //   'FuelConsumption': mocksession.content[0].fuelConsumption,
  //   'Alerts':mocksession.content[0].alerts,
  //   'Driver Name': mocksession.content[0].driverName,
  //   'Overall trip score': mocksession.content[0].tripScore,
  //   'DriverId': mocksession.content[0].driverId,
  // 'MaxSpeed': mocksession.content[0].maxSpeed
  //   }];
   
  
  //   component.selectedTrip = selectedVehicle;
   
  //   const getTripSessionsSpy = spyOn(component, 'getTripSessions').and.callThrough();
  //   const trackvehicle = spyOn(spyTrackVehicleControllerService,'getTrackingSessionsForVehicleUsingGET').and.returnValue(of(mocksession))
  
  //   component.getTripSessions();
    
  
  //   expect(getTripSessionsSpy).toHaveBeenCalled();
  //   expect(trackvehicle).toHaveBeenCalledWith(selectedVehicle.vehicleId,null,null,null,null,null);
 
  //   fixture.detectChanges(); 
   
  // expect(component.content).toEqual(mocktracksession)
  // expect(component.selectedTripDetails).toEqual(mocktracksession[0])
  
    
  // });
});
