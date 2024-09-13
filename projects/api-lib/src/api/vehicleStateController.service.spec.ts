import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehicleStateControllerService } from './vehicleStateController.service';
import { Configuration } from '../configuration';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { VehicleStateDto } from '../model/vehicleStateDto';
import { MutipleVehicleDTO } from '../model/mutipleVehicleDTO';
import { TblStateType } from '../model/tblStateType';
import { VehStateResponseDTO } from '../model/vehStateResponseDTO';
import { AssetDto } from '../model/assetDto';
import { HashMapOflongAndobject } from '../model/hashMapOflongAndobject';

describe('VehicleStateControllerService', () => {
  let service: VehicleStateControllerService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    const mockConfig = { vehicleStateServiceBasePath: 'http://mock-base-path' };
    localStorageServiceMock.getItem.and.returnValue('mockEncryptedConfig');
    cryptoServiceMock.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehicleStateControllerService,
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: new Configuration() }
      ]
    });
    service = TestBed.inject(VehicleStateControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('addVehicleStateUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVehicleStateDto: VehicleStateDto = {
        isActive: true,
        stateDescription: 'Test State',
        stateParams: ['param1', 'param2'],
        stateType: 'TestType'
      };
      const mockResponse = 'Success';

      service.addVehicleStateUsingPOST(mockVehicleStateDto).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/addVehicleState`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockVehicleStateDto);
      req.flush(mockResponse);
    });
  });

  describe('averageVehicleUsageUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockMutipleVehicleDTO: MutipleVehicleDTO = {
        vehicleID: [1, 2, 3],
        vehicles: [4, 5, 6]
      };
      const mockResponse: { [key: string]: Array<number> } = { 'usage': [10, 20, 30] };

      service.averageVehicleUsageUsingPOST(mockMutipleVehicleDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/averageVehicleUsage`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockMutipleVehicleDTO);
      req.flush(mockResponse);
    });
  });

  describe('getVehiclePoolByIdUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockStateId = 1;
      const mockResponse: TblStateType = {
        isActive: true,
        stateTypeDesc: 'Test Description',
        stateTypeId: 1,
        stateTypeName: 'Test State',
        tblStateDefiners: []
      };

      service.getVehiclePoolByIdUsingGET(mockStateId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/stateid/${mockStateId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getVehiclePoolByVehicleIdUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockMutipleVehicleDTO: MutipleVehicleDTO = {
        vehicleID: [1, 2, 3],
        vehicles: [4, 5, 6]
      };
      const mockResponse: VehStateResponseDTO[] = [{
        connectionStatus: 'Connected',
        faultStatus: 'No Fault',
        ignitionStatus: 'On',
        maintenanceStatus: 'Up to date',
        movementStatus: 'Moving',
        odometerValue: 50000,
        subscripStatus: 'Active',
        tripStatus: 'In Progress',
        vehicleID: 1
      }];

      service.getVehiclePoolByVehicleIdUsingPOST(mockMutipleVehicleDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/find`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockMutipleVehicleDTO);
      req.flush(mockResponse);
    });
  });

  describe('getUsageDetailsUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockAssetId = 1;
      const mockFromDate = '2023-01-01';
      const mockToDate = '2023-12-31';
      const mockResponse: { [key: string]: any } = { 'usage': 100 };

      service.getUsageDetailsUsingGET(mockAssetId, mockFromDate, mockToDate).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/asset/${mockAssetId}/usage/details?fromDate=${mockFromDate}&toDate=${mockToDate}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getTotalUsageUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockAssetDto: AssetDto = { assetID: [1, 2, 3] };
      const mockResponse: HashMapOflongAndobject[] = [{ key: 1, value: { usage: 100 } }];

      service.getTotalUsageUsingPOST(mockAssetDto).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/vehiclestate/usage/summary`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockAssetDto);
      req.flush(mockResponse);
    });
  });
});