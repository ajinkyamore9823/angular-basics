import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehiclesUpdateDataService } from './vehiclesUpdateData.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';
import { VehicleUpdateDTO } from '../model/vehicleUpdateDTO';
import { ITagsMaster } from '../model/iTagsMaster';

describe('VehiclesUpdateDataService', () => {
  let service: VehiclesUpdateDataService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    const mockConfig = { otaServiceBasePath: 'http://mock-base-path' };
    localStorageServiceMock.getItem.and.returnValue('mockEncryptedConfig');
    cryptoServiceMock.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehiclesUpdateDataService,
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: new Configuration({ accessToken: 'mock-token' }) }
      ]
    });

    service = TestBed.inject(VehiclesUpdateDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set basePath from decrypted config', () => {
    expect(service['basePath']).toBe('http://mock-base-path');
  });

  describe('getAllVehicleUpdatesWithFilter', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleUpdateDTO = {
        vehicleId: 1,
        vin: 'TEST1234567890',
        registrationNo: 'ABC123',
        vehicleType: 'Car',
        vehicleMake: 'TestMake',
        vehicleModel: 'TestModel',
        vehicleYear: '2023',
        vehicleMfrName: 'TestManufacturer',
        packageId: 100,
        currentTitle: 'Current Update',
        currentVersion: '1.0',
        availableTitle: 'New Update',
        availableVersion: '2.0',
        updateStatus: 'Available',
        statusOn: new Date(),
        expiryOn: new Date(),
        metadata: { key: 'value' }
      };
      const vehicleId = 123;
      const page = 1;
      const searchCriteria = 'test';
      const size = 10;
      const sort = ['currentTitle,asc'];

      service.getAllVehicleUpdatesWithFilter(vehicleId, page, searchCriteria, size, sort).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url === 'http://mock-base-path/updates/vehicle/123'
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('searchCriteria')).toBe(searchCriteria);
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.get('sort')).toBe(sort[0]);
      expect(req.request.headers.get('Authorization')).toBe('Bearer mock-token');

      req.flush(mockResponse);
    });

    it('should throw an error if vehicleId is not provided', () => {
      expect(() => service.getAllVehicleUpdatesWithFilter(null as any)).toThrowError('Required parameter vehicleId was null or undefined when calling getAllVehicleUpdatesWithFilter.');
    });
  });

  describe('getAllVehicleUpdatesWithFilter1', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleUpdateDTO[] = [{
        vehicleId: 1,
        vin: 'TEST1234567890',
        registrationNo: 'ABC123',
        vehicleType: 'Car',
        vehicleMake: 'TestMake',
        vehicleModel: 'TestModel',
        packageId: 100,
        currentTitle: 'Current Update',
        currentVersion: '1.0',
        availableTitle: 'New Update',
        availableVersion: '2.0',
        updateStatus: 'Available',
        expiryOn: new Date(),
        vehicleMfrName: 'TestMfr'
      }];
      const page = 1;
      const searchCriteria = 'test';
      const searchType = 'vin';
      const size = 10;
      const sort = ['currentTitle,asc'];

      service.getAllVehicleUpdatesWithFilter1(page, searchCriteria, searchType, size, sort).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url === 'http://mock-base-path/updates/vehicles'
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('searchCriteria')).toBe(searchCriteria);
      expect(req.request.params.get('searchType')).toBe(searchType);
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.get('sort')).toBe(sort[0]);
      expect(req.request.headers.get('Authorization')).toBe('Bearer mock-token');

      req.flush(mockResponse);
    });
  });

  describe('getTagsOfVehicleUpdatesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: ITagsMaster[] = [{ tag: 'Tag1', tagKey: 'Key1', tagValue: 'Value1' }];
      const tagsType = 'testType';
      const tag = 'testTag';

      service.getTagsOfVehicleUpdatesUsingGET(tagsType, tag).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url === 'http://mock-base-path/updates/vehicles/tags'
      );

      expect(req.request.params.get('tagsType')).toBe(tagsType);
      expect(req.request.params.get('tag')).toBe(tag);
      expect(req.request.headers.get('Authorization')).toBe('Bearer mock-token');

      req.flush(mockResponse);
    });

    it('should throw an error if tagsType is not provided', () => {
      expect(() => service.getTagsOfVehicleUpdatesUsingGET(null as any)).toThrowError('Required parameter tagsType was null or undefined when calling getTagsOfVehicleUpdatesUsingGET.');
    });
  });

  describe('getVehicleUpdatesForListUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleUpdateDTO[] = [{
        vehicleId: 1,
        vin: 'TEST1234567890',
        registrationNo: 'ABC123',
        vehicleType: 'Car',
        vehicleMake: 'TestMake',
        vehicleModel: 'TestModel',
        packageId: 100,
        currentTitle: 'Current Update',
        currentVersion: '1.0',
        availableTitle: 'New Update',
        availableVersion: '2.0',
        updateStatus: 'Available',
        expiryOn: new Date(),
        vehicleMfrName: 'TestMfr'
      }];
      const vehicleIdList = [1, 2, 3];
      const page = 1;
      const size = 10;
      const sort = ['currentTitle,asc'];

      service.getVehicleUpdatesForListUsingGET(vehicleIdList, page, size, sort).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url === 'http://mock-base-path/updates/vehicle/list'
      );

      expect(req.request.params.getAll('vehicleIdList')).toEqual(['1', '2', '3']);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.get('sort')).toBe(sort[0]);

      req.flush(mockResponse);
    });

    it('should throw an error if vehicleIdList is not provided', () => {
      expect(() => service.getVehicleUpdatesForListUsingGET(null as any)).toThrowError('Required parameter vehicleIdList was null or undefined when calling getVehicleUpdatesForListUsingGET.');
    });
  });

  // Test for private method canConsumeForm
  it('should correctly determine if it can consume form data', () => {
    expect(service['canConsumeForm'](['multipart/form-data'])).toBeTruthy();
    expect(service['canConsumeForm'](['application/json'])).toBeFalsy();
  });
});
