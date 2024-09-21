import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehiclePackageResourceService } from './vehiclePackageResource.service';
import { VehiclePackage } from '../model/vehiclePackage';
import { PackageData } from '../model/packageData';
import { Configuration } from 'api-lib/configuration';

describe('VehiclePackageResourceService', () => {
  let service: VehiclePackageResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [VehiclePackageResourceService]
    });
    service = TestBed.inject(VehiclePackageResourceService);
    httpMock = TestBed.inject(HttpTestingController);
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createVehiclePackageUsingPOST', () => {
    it('should create a vehicle package', () => {
      const vehiclePackage: VehiclePackage = {
        packageData: {} as PackageData,
        vehicleMake: 'Toyota',
        vehicleModel: 'Camry',
        vehicleYear: 2022
      };

      service.createVehiclePackageUsingPOST(vehiclePackage).subscribe(
        createdPackage => expect(createdPackage).toEqual(vehiclePackage),
        fail
      );

      const req = httpMock.expectOne(`${basePath}/api/vehicle-packages`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(vehiclePackage);
      req.flush(vehiclePackage);
    });
  });

  describe('deleteVehiclePackageUsingDELETE', () => {
    it('should delete a vehicle package', () => {
      const id = 1;

      service.deleteVehiclePackageUsingDELETE(id).subscribe(
        response => expect(response).toBeNull(),
        fail
      );

      const req = httpMock.expectOne(`${basePath}/api/vehicle-packages/${id}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('getAllVehiclePackagesUsingGET', () => {
    it('should get all vehicle packages', () => {
      const vehiclePackages: VehiclePackage[] = [
        {packageData: {} as PackageData, vehicleMake: 'Toyota'},
        {packageData: {} as PackageData, vehicleMake: 'Honda'}
      ];

      service.getAllVehiclePackagesUsingGET().subscribe(
        packages => expect(packages).toEqual(vehiclePackages),
        fail
      );

      const req = httpMock.expectOne(`${basePath}/api/vehicle-packages`);
      expect(req.request.method).toBe('GET');
      req.flush(vehiclePackages);
    });
  });

  describe('getVehiclePackageUsingGET', () => {
    it('should get a vehicle package by id', () => {
      const id = 1;
      const vehiclePackage: VehiclePackage = {
        packageData: {} as PackageData,
        vehicleMake: 'Toyota'
      };

      service.getVehiclePackageUsingGET(id).subscribe(
        retrievedPackage => expect(retrievedPackage).toEqual(vehiclePackage),
        fail
      );

      const req = httpMock.expectOne(`${basePath}/api/vehicle-packages/${id}`);
      expect(req.request.method).toBe('GET');
      req.flush(vehiclePackage);
    });
  });

  describe('updateVehiclePackageUsingPUT', () => {
    it('should update a vehicle package', () => {
      const vehiclePackage: VehiclePackage = {
        id: 1,
        packageData: {} as PackageData,
        vehicleMake: 'Toyota',
        vehicleModel: 'Camry',
        vehicleYear: 2022
      };

      service.updateVehiclePackageUsingPUT(vehiclePackage).subscribe(
        updatedPackage => expect(updatedPackage).toEqual(vehiclePackage),
        fail
      );

      const req = httpMock.expectOne(`${basePath}/api/vehicle-packages`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(vehiclePackage);
      req.flush(vehiclePackage);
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

  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new VehiclePackageResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe(testBasePath + 'packaging');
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
    const testService = new VehiclePackageResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });

  it('should handle null vehiclePackage in createVehiclePackageUsingPOST', () => {
    expect(() => service.createVehiclePackageUsingPOST(null as any)).toThrowError('Required parameter vehiclePackage was null or undefined when calling createVehiclePackageUsingPOST.');
  });

  it('should handle null id in deleteVehiclePackageUsingDELETE', () => {
    expect(() => service.deleteVehiclePackageUsingDELETE(null as any)).toThrowError('Required parameter id was null or undefined when calling deleteVehiclePackageUsingDELETE.');
  });

  it('should handle pagination parameters in getAllVehiclePackagesUsingGET', () => {
    const page = 1;
    const size = 10;
    const sort = ['name,asc'];

    service.getAllVehiclePackagesUsingGET(page, size, sort).subscribe();

    const req = httpMock.expectOne(`${basePath}/api/vehicle-packages?page=1&size=10&sort=name,asc`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should handle null parameters in getAllVehiclePackagesUsingGET', () => {
    service.getAllVehiclePackagesUsingGET(null, null, null).subscribe();

    const req = httpMock.expectOne(`${basePath}/api/vehicle-packages`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should handle null id in getVehiclePackageUsingGET', () => {
    expect(() => service.getVehiclePackageUsingGET(null as any)).toThrowError('Required parameter id was null or undefined when calling getVehiclePackageUsingGET.');
  });

  it('should handle null vehiclePackage in updateVehiclePackageUsingPUT', () => {
    expect(() => service.updateVehiclePackageUsingPUT(null as any)).toThrowError('Required parameter vehiclePackage was null or undefined when calling updateVehiclePackageUsingPUT.');
  });

  it('should return false for canConsumeForm when consumes does not contain multipart/form-data', () => {
    const consumes = ['application/json'];
    expect((service as any).canConsumeForm(consumes)).toBeFalsy();
  });
});
