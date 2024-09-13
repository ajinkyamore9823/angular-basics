import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PlanTripControllerService } from './planTripController.service';
// import { CreateTripRequestDTO, PlanTripResponseDTO, UpdatePlanTripRequestDTO, UpdateTripDetailsRequestDTO, DeletePlanTripsResponseDTO, UpdateDriverDetailsRequestDTO } from '../model/models';
import { CreateTripRequestDTO } from '../model/createTripRequestDTO';
import { PlanTripResponseDTO } from '../model/planTripResponseDTO';
import { UpdatePlanTripRequestDTO } from '../model/updatePlanTripRequestDTO';
import { UpdateTripDetailsRequestDTO } from '../model/updateTripDetailsRequestDTO';
import { DeletePlanTripsResponseDTO } from '../model/deletePlanTripsResponseDTO';
import { UpdateDriverDetailsRequestDTO } from '../model/updateDriverDetailsRequestDTO';
import { Configuration } from 'api-lib';
import { of } from 'rxjs';

describe('PlanTripControllerService', () => {
  let service: PlanTripControllerService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let configurationMock: Configuration;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
    
    configurationMock = new Configuration({
      basePath: 'https://api.example.com/tracking',
      withCredentials: false
    });
    // configurationMock.defaultHeaders = new HttpHeaders();

    TestBed.configureTestingModule({
      providers: [
        PlanTripControllerService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: Configuration, useValue: configurationMock }
      ]
    });

    service = TestBed.inject(PlanTripControllerService);
  });


  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a trip', (done) => {
    const mockRequest: CreateTripRequestDTO = {
      customerId: 1,
      returnTripTime: '2023-09-15 10:00:00',
      tripEndTime: '2023-09-15 09:00:00',
      tripStartTime: '2023-09-15 08:00:00'
    };
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip created successfully',
      tripId: 1,
      tripName: 'Test Trip'
    };
    httpClientSpy.post.and.returnValue(of(mockResponse));

    service.createTripUsingPOST(mockRequest).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should delete a planned trip', (done) => {
    const tripId = 1;
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip deleted successfully',
      tripId: 1,
      tripName: 'Test Trip'
    };
    httpClientSpy.delete.and.returnValue(of(mockResponse));

    service.deletePlannedTripByTripIdUsingDELETE(tripId).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should update planned trip details', (done) => {
    const tripId = 1;
    const mockRequest: UpdatePlanTripRequestDTO = {
      tripStartTime: { time: 1631692800000 },
      tripEndTime: { time: 1631696400000 }
    };
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip updated successfully',
      tripId: 1,
      tripName: 'Updated Trip'
    };
    httpClientSpy.put.and.returnValue(of(mockResponse));

    service.updatePlannedTripDetailsUsingPUT(tripId, mockRequest).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should update planned trip', (done) => {
    const tripId = 1;
    const mockRequest: UpdateTripDetailsRequestDTO = {
      srcPlace: { lat: '0', lng: '0' },
      tripEndTime: '2023-09-15 09:00:00',
      tripStartTime: '2023-09-15 08:00:00'
    };
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip updated successfully',
      tripId: 1,
      tripName: 'Updated Trip'
    };
    httpClientSpy.put.and.returnValue(of(mockResponse));

    service.updatePlannedTripUsingPUT(tripId, mockRequest).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should delete multiple planned trips', (done) => {
    const tripIds = '1,2,3';
    const mockResponse: DeletePlanTripsResponseDTO[] = [
      { message: 'Trip 1 deleted successfully', tripId: '1', tripName: 'Trip 1' },
      { message: 'Trip 2 deleted successfully', tripId: '2', tripName: 'Trip 2' },
      { message: 'Trip 3 deleted successfully', tripId: '3', tripName: 'Trip 3' }
    ];
    httpClientSpy.delete.and.returnValue(of(mockResponse));

    service.deletePlannedTripsByTripIdsUsingDELETE(tripIds).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should update vehicle driver details', (done) => {
    const tripId = 1;
    const mockRequest: UpdateDriverDetailsRequestDTO = {
      mappingStatus: 'ASSIGNED',
      vehicleDriverMappings: [{ driverId: 1, vin: 'ABC123' }]
    };
    const mockResponse: PlanTripResponseDTO = {
      message: 'Driver details updated successfully',
      tripId: 1,
      tripName: 'Updated Trip'
    };
    httpClientSpy.put.and.returnValue(of(mockResponse));

    service.updateVehicleDriverDetailsUsingPUT(mockRequest, tripId).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });
});