import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehiclePoolResourceService } from './vehiclePoolResource.service';
import { Configuration } from '../configuration';
import { VehiclePoolMappingDTO } from '../model/vehiclePoolMappingDTO';
import { TblVehiclePool } from '../model/tblVehiclePool';
import { MutipleVehicleDTO } from '../model/mutipleVehicleDTO';
import { MultipleVehiclePoolDTO } from '../model/multipleVehiclePoolDTO';

describe('VehiclePoolResourceService', () => {
  let service: VehiclePoolResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehiclePoolResourceService,
        { provide: Configuration, useValue: new Configuration() }
      ]
    });
    service = TestBed.inject(VehiclePoolResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('assignVehiclesToPoolUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVpm: VehiclePoolMappingDTO = { poolId: 1, vehicles: [1, 2, 3] };
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Test Pool' };

      service.assignVehiclesToPoolUsingPOST(mockVpm).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePool/assignVehicles`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVpm);
      req.flush(mockResponse);
    });
  });

  describe('createVehiclePoolUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVehiclePool: TblVehiclePool = { poolName: 'New Pool' };
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'New Pool' };

      service.createVehiclePoolUsingPOST(mockVehiclePool).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePool/add`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVehiclePool);
      req.flush(mockResponse);
    });
  });

  describe('getVehiclePoolByIdUserUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockVehiclePoolId = 1;
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Test Pool' };

      service.getVehiclePoolByIdUserUsingGET(mockVehiclePoolId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePoolbyOwner/${mockVehiclePoolId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getVehiclePoolByIdUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockVehiclePoolId = 1;
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Test Pool' };

      service.getVehiclePoolByIdUsingGET(mockVehiclePoolId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePoolbyID/${mockVehiclePoolId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getVehiclePoolByVehicleIdUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockMpDTO: MutipleVehicleDTO = { vehicleID: [1, 2, 3] };
      const mockResponse: TblVehiclePool[] = [{ vehiclePoolId: 1, poolName: 'Test Pool' }];

      service.getVehiclePoolByVehicleIdUsingPOST(mockMpDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePoolbyVehicleID`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockMpDTO);
      req.flush(mockResponse);
    });
  });

  describe('getvehiclebyVehiclePoolIDUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockMvpDTO: MultipleVehiclePoolDTO = { poolID: [1, 2, 3] };
      const mockResponse: any[] = [{ vehicleId: 1, registrationNo: 'ABC123' }];

      service.getvehiclebyVehiclePoolIDUsingPOST(mockMvpDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclebyVehiclePoolID`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockMvpDTO);
      req.flush(mockResponse);
    });
  });

  describe('unAssignVehiclesToPoolUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVpm: VehiclePoolMappingDTO = { poolId: 1, vehicles: [1, 2, 3] };
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Test Pool' };

      service.unAssignVehiclesToPoolUsingPOST(mockVpm).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePool/unAssignVehicles`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVpm);
      req.flush(mockResponse);
    });
  });

  describe('updateVehiclePoolUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVehiclePool: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Updated Pool' };
      const mockResponse: TblVehiclePool = { vehiclePoolId: 1, poolName: 'Updated Pool' };

      service.updateVehiclePoolUsingPOST(mockVehiclePool).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehicle/vehiclePool/update`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVehiclePool);
      req.flush(mockResponse);
    });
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
});
