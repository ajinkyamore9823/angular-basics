import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PlanTripControllerService } from './planTripController.service';
import { Configuration } from 'api-lib';
// import { CreateTripRequestDTO, PlanTripResponseDTO, UpdatePlanTripRequestDTO, UpdateTripDetailsRequestDTO, DeletePlanTripsResponseDTO, UpdateDriverDetailsRequestDTO, AvailableDriverResponseDTO, DriverTripDetailsDTO, TripDetailsResponseDTO, CustomerPlanTripResponseDTO, PlanTripDTO, UpdateDriverRequestDTO, UpdateDriverResponseDTO } from '../model/models';
import { CreateTripRequestDTO } from 'api-lib/model/createTripRequestDTO';
import { PlanTripResponseDTO } from 'api-lib/model/planTripResponseDTO';
import { AvailableDriverResponseDTO } from 'api-lib/model/availableDriverResponseDTO';
import { DriverTripDetailsDTO } from 'api-lib/model/driverTripDetailsDTO';
import { UserPlanTripResponseDTO } from 'api-lib/model/userPlanTripResponseDTO';
import { TripDetailsResponseDTO } from 'api-lib/model/tripDetailsResponseDTO';
import { CustomerPlanTripResponseDTO } from 'api-lib/model/customerPlanTripResponseDTO';
import { PlanTripDTO } from 'api-lib/model/planTripDTO';
import { UpdateDriverRequestDTO } from 'api-lib/model/updateDriverRequestDTO';
import { UpdateDriverResponseDTO } from 'api-lib/model/updateDriverResponseDTO';
import { UpdatePlanTripRequestDTO } from 'api-lib/model/updatePlanTripRequestDTO';
import { UpdateTripDetailsRequestDTO } from 'api-lib/model/updateTripDetailsRequestDTO';
import { DeletePlanTripsResponseDTO } from 'api-lib/model/deletePlanTripsResponseDTO';
import { UpdateDriverDetailsRequestDTO } from 'api-lib/model/updateDriverDetailsRequestDTO';

describe('PlanTripControllerService', () => {
  let service: PlanTripControllerService;
  let httpMock: HttpTestingController;
  let configurationMock: Configuration;

  beforeEach(() => {
    configurationMock = new Configuration({
      basePath: 'https://api.example.com/tracking'
    });

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        PlanTripControllerService,
        { provide: Configuration, useValue: configurationMock }
      ]
    });

    service = TestBed.inject(PlanTripControllerService);
    httpMock = TestBed.inject(HttpTestingController);

    // Manually set the basePath on the service
    (service as any).basePath = configurationMock.basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('should create a trip', () => {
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

    service.createTripUsingPOST(mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should delete a planned trip', () => {
    const tripId = 1;
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip deleted successfully',
      tripId: 1,
      tripName: 'Test Trip'
    };

    service.deletePlannedTripByTripIdUsingDELETE(tripId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${tripId}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });

  it('should get all available drivers', () => {
    const tripId = 1;
    const vin = 'ABC123';
    const mockResponse: AvailableDriverResponseDTO = {
      availableDrivers: [],
      availableDriversCount: 0,
      currentDriverAssignedToVehicle: 'John Doe',
      tripId: 1,
      vin: 'ABC123'
    };

    service.getAllAvailableDriversUsingGET(tripId, vin).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${tripId}/${vin}/drivers/all`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get all plan trips by driverId', () => {
    const driverId = 1;
    const mockResponse: DriverTripDetailsDTO = {
      driverId: 1,
      planTripDetails: []
    };

    service.getAllPlanTripsByDriverIdUsingGET(driverId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${driverId}/view/all`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get all plan trips by userId', () => {
    const userId = 1;
    const mockResponse: UserPlanTripResponseDTO[] = [{
      tripDetails: [],
      userId: 1
    }];

    service.getAllPlanTripsByUserIdUsingGET(userId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${userId}/all`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get all plan trips by vin', () => {
    const vin = 'ABC123';
    const mockResponse: TripDetailsResponseDTO = {
      tripDetails: [],
      vin: 'ABC123'
    };

    service.getAllPlanTripsByVinUsingGET(vin).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${vin}/getAllTrips`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get all plan trips by customerId', () => {
    const customerId = 1;
    const mockResponse: CustomerPlanTripResponseDTO[] = [{
      customerId: 1,
      tripDetails: []
    }];

    service.getAllPlanTripsBycustomerIdUsingGET(customerId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/view/all/${customerId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get all planned trips', () => {
    const mockResponse: PlanTripDTO[] = [{
      tripId: 1,
      tripName: 'Test Trip'
    }];

    service.getAllPlannedTripsUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/all`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get available vehicles for planning trip', () => {
    const fromDate = '2023-09-15';
    const mockResponse: string[] = ['VIN1', 'VIN2', 'VIN3'];

    service.getAvailableVehiclesForPlanningTripUsingGET(fromDate).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/vehicles/available?fromDate=${fromDate}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get trip by tripId', () => {
    const tripId = 1;
    const mockResponse: PlanTripDTO = {
      tripId: 1,
      tripName: 'Test Trip'
    };

    service.getTripByTripIdUsingGET(tripId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${tripId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should update driver to vehicle', () => {
    const mockRequest: UpdateDriverRequestDTO = {
      driverId: 1,
      tripId: 1,
      vin: 'ABC123'
    };
    const mockResponse: UpdateDriverResponseDTO = {
      driverId: 1,
      message: 'Driver updated successfully',
      tripId: 1,
      vin: 'ABC123'
    };

    service.updateDriverToVehicleUsingPOST(mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/driver/vehicle`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should update planned trip details', () => {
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

    service.updatePlannedTripDetailsUsingPUT(tripId, mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${tripId}`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should update planned trip', () => {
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

    service.updatePlannedTripUsingPUT(tripId, mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/details/${tripId}`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should delete multiple planned trips', () => {
    const tripIds = '1,2,3';
    const mockResponse: DeletePlanTripsResponseDTO[] = [
      { message: 'Trip 1 deleted successfully', tripId: '1', tripName: 'Trip 1' },
      { message: 'Trip 2 deleted successfully', tripId: '2', tripName: 'Trip 2' },
      { message: 'Trip 3 deleted successfully', tripId: '3', tripName: 'Trip 3' }
    ];

    service.deletePlannedTripsByTripIdsUsingDELETE(tripIds).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/multi-delete?tripIds=${tripIds}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });

  it('should delete trip vehicle mapping', () => {
    const tripId = 1;
    const vin = 'ABC123';
    const mockResponse: PlanTripResponseDTO = {
      message: 'Trip vehicle mapping deleted successfully',
      tripId: 1,
      tripName: 'Test Trip'
    };

    service.deleteTripVehicleMappingUsingDELETE(tripId, vin).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/${tripId}/${vin}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });

  it('should update vehicle driver details', () => {
    const tripId = 1;
    const mockRequest: UpdateDriverDetailsRequestDTO = {
      mappingStatus: 'ASSIGNED',
      vehicleDriverMappings: [{ driverId: 1, vin: 'ABC123' }]
    };
    const mockResponse: PlanTripResponseDTO = {
      message: 'Vehicle driver details updated successfully',
      tripId: 1,
      tripName: 'Updated Trip'
    };

    service.updateVehicleDriverDetailsUsingPUT(mockRequest, tripId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${configurationMock.basePath}/api/v1/plan/trip/vehicles/${tripId}`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });
  describe('canConsumeForm', () => {
    it('should return true if consumes contains "multipart/form-data"', () => {
      const consumes = ['multipart/form-data', 'application/json'];
      expect(service['canConsumeForm'](consumes)).toBeTruthy();
    });

    it('should return false if consumes does not contain "multipart/form-data"', () => {
      const consumes = ['application/json'];
      expect(service['canConsumeForm'](consumes)).toBeFalsy();
    });
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new PlanTripControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comtracking');
  });

  it('should set configuration correctly when provided', () => {
    const testConfig: Configuration = {
      apiKeys: { test: 'key' },
      username: 'testuser',
      password: 'testpass',
      accessToken: 'testtoken',
      basePath: 'http://test.com',
      withCredentials: true,
      selectHeaderContentType: (contentTypes: string[]) => contentTypes[0],
      selectHeaderAccept: (accepts: string[]) => accepts[0],
      isJsonMime: (mime: string) => /^application\/json/.test(mime)
    };
    const testService = new PlanTripControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
