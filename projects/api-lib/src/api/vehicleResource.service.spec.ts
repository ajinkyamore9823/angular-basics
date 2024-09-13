import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehicleResourceService } from './vehicleResource.service';
import { Configuration } from '../configuration';
import { VehicleDTO } from '../model/models';
import { TblVehicle } from '../model/tblVehicle';
import { VehicleResponseDTO } from 'api-lib';
import { TblVehicleType } from 'api-lib/model/tblVehicleType';
import { VehicleUpdateDTO } from 'api-lib/model/vehicleUpdateDTO';
import { PageOfVehicleFaultStatus } from 'api-lib/model/pageOfVehicleFaultStatus';
import { VehicleFilterResponseDTO } from 'api-lib/model/vehicleFilterResponseDTO';
import { VehicleComponentStatusDTO } from 'api-lib';
import { Resource } from 'api-lib/model/resource';

describe('VehicleResourceService', () => {
  let service: VehicleResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehicleResourceService,
        { provide: Configuration, useValue: new Configuration() }
      ]
    });
    service = TestBed.inject(VehicleResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createVehicleUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVehicleDTO: VehicleDTO = { vehicleId: 1, registrationNo: 'ABC123' };
      const mockResponse: TblVehicle = { vehicleId: 1, registrationNo: 'ABC123' };

      service.createVehicleUsingPOST(mockVehicleDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVehicleDTO);
      req.flush(mockResponse);
    });
  });

  describe('deleteUsingDELETE', () => {
    it('should send a DELETE request with correct parameters', () => {
      const mockRegistrationNo = 'ABC123';
      const mockResponse: VehicleResponseDTO = { vehicleId: 1 };

      service.deleteUsingDELETE(mockRegistrationNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehicleRegistrationNo/${mockRegistrationNo}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);
    });
  });

  describe('getActiveVehicleIdByRegNumberUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockRegistrationNo = 'ABC123';
      const mockResponse = 1;

      service.getActiveVehicleIdByRegNumberUsingGET(mockRegistrationNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/getVehicleIdByRegistrationNo/${mockRegistrationNo}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllVehicleTypesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TblVehicleType[] = [{ vehicleTypeId: 1, vehicleType: 'Car' }];

      service.getAllVehicleTypesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehicleTypes/`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('updateVehicleUsingPUT1', () => {
    it('should send a PUT request with correct parameters', () => {
      const mockVehicleUpdateDTO: VehicleUpdateDTO = {
        vehicleId: 1,
        vin: 'ABC123',
        registrationNo: 'XYZ789',
        vehicleType: 'Car',
        vehicleMake: 'Toyota',
        vehicleModel: 'Corolla',
        vehicleMfrName: 'Toyota',
        packageId: 1,
        currentTitle: 'Current',
        currentVersion: '1.0',
        availableTitle: 'Available',
        availableVersion: '2.0',
        updateStatus: 'Pending',
        expiryOn: new Date()
      };
      const mockResponse: TblVehicle = { vehicleId: 1, registrationNo: 'XYZ789' };

      service.updateVehicleUsingPUT1(mockVehicleUpdateDTO, 1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockVehicleUpdateDTO);
      req.flush(mockResponse);
    });
  });

  describe('getAllVehicleDetailsUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: PageOfVehicleFaultStatus = {
        content: [],
        totalElements: 0,
        totalPages: 0,
        size: 10,
        number: 0
      };

      service.getAllVehicleDetailsUsingGET(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/getAllVehicles?customerId=1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getFilteredDropdownDataUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleFilterResponseDTO = {
        brands: ['Toyota', 'Honda'],
        fuelTypes: ['Petrol', 'Diesel'],
        vehicleTypes: ['Car', 'Truck']
      };

      service.getFilteredDropdownDataUsingGET(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/filter-dropdown/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getVehicleComponentsByVehicleIdUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleComponentStatusDTO = {
        badComponentsCount: 1,
        criticalComponentsCount: 0,
        goodComponentsCount: 5,
        okComponentsCount: 2,
        componentDetailsDTO: []
      };

      service.getVehicleComponentsByVehicleIdUsingGET(1, 1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/1/components?customerId=1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });
});