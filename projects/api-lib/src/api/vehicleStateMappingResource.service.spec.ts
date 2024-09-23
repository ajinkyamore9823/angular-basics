import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehicleStateMappingResourceService } from './vehicleStateMappingResource.service';
import { Configuration } from '../configuration';
import { TblVehicleStateMapping } from '../model/tblVehicleStateMapping';

describe('VehicleStateMappingResourceService', () => {
  let service: VehicleStateMappingResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehicleStateMappingResourceService,
        { provide: Configuration, useValue: new Configuration() }
      ]
    });
    service = TestBed.inject(VehicleStateMappingResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllByStateUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TblVehicleStateMapping[] = [{ 
        vehicleStateMappingId: 1, 
        value: true, 
        active: true
      }];
      const stateName = 'TestState';

      service.getAllByStateUsingGET(stateName).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`https://localhost:8085/api/v1/vehicle/state/map/byState/${stateName}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllByVehicleUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TblVehicleStateMapping[] = [{ 
        vehicleStateMappingId: 1, 
        value: true, 
        active: true
      }];
      const vehicleRegNo = 'ABC123';

      service.getAllByVehicleUsingGET(vehicleRegNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`https://localhost:8085/api/v1/vehicle/state/map/byVehicle/${vehicleRegNo}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getByVehicleAndStateUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TblVehicleStateMapping = { 
        vehicleStateMappingId: 1, 
        value: true, 
        active: true
      };
      const stateName = 'TestState';
      const vehicleRegNo = 'ABC123';

      service.getByVehicleAndStateUsingGET(stateName, vehicleRegNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`https://localhost:8085/api/v1/vehicle/state/map/${vehicleRegNo}/${stateName}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('mapVehicleStateUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockResponse: TblVehicleStateMapping = { 
        vehicleStateMappingId: 1, 
        value: true, 
        active: true
      };
      const stateName = 'TestState';
      const value = true;
      const vehicleRegNo = 'ABC123';

      service.mapVehicleStateUsingPOST(stateName, value, vehicleRegNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`https://localhost:8085/api/v1/vehicle/state/map/${vehicleRegNo}/${stateName}/${value}`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
    });
  });

  describe('updateVehicleStateUsingPUT', () => {
    it('should send a PUT request with correct parameters', () => {
      const mockResponse: TblVehicleStateMapping = { 
        vehicleStateMappingId: 1, 
        value: false, 
        active: true
      };
      const stateName = 'TestState';
      const value = false;
      const vehicleRegNo = 'ABC123';

      service.updateVehicleStateUsingPUT(stateName, value, vehicleRegNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`https://localhost:8085/api/v1/vehicle/state/map/${vehicleRegNo}/${stateName}/${value}`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });
  // Test case for when stateName is null or undefined
it('should throw an error when stateName is null or undefined', () => {
  expect(() => {
    service.getAllByStateUsingGET(null);
  }).toThrowError('Required parameter stateName was null or undefined when calling getAllByStateUsingGET.');
});

// Test case for when value is null or undefined
it('should throw an error when value is null or undefined', () => {
  expect(() => {
    service.mapVehicleStateUsingPOST('TestState', null, 'ABC123');
  }).toThrowError('Required parameter value was null or undefined when calling mapVehicleStateUsingPOST.');
});

// Test case for when vehicleRegNo is null or undefined
it('should throw an error when vehicleRegNo is null or undefined', () => {
  expect(() => {
    service.mapVehicleStateUsingPOST('TestState', true, null);
  }).toThrowError('Required parameter vehicleRegNo was null or undefined when calling mapVehicleStateUsingPOST.');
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
