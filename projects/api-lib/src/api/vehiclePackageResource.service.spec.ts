import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehiclePackageResourceService } from './vehiclePackageResource.service';
import { VehiclePackage } from '../model/vehiclePackage';
import { PackageData } from '../model/packageData';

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
});