import { TestBed } from '@angular/core/testing';
import { DevicePackageResourceService } from "./devicePackageResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, DevicePackage } from 'api-lib';

describe("DevicePackageResourceService", () => {
  let service: DevicePackageResourceService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({dashboardMapServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        DevicePackageResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DevicePackageResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });

  it('should handle canConsumeForm method call', () => {
    service['canConsumeForm'](['multipart/form-data']);
    service['canConsumeForm']([]);
  });

  it('should handle createDevicePackageUsingPOST method call',()=>{
    const mockParam:DevicePackage = {
      packageData: undefined
    }
    service.createDevicePackageUsingPOST(mockParam);
    expect(() => service.createDevicePackageUsingPOST(null)).toThrowError('Required parameter devicePackage was null or undefined when calling createDevicePackageUsingPOST.');
  });

  it('should handle deleteDevicePackageUsingDELETE method call',()=>{
    service.deleteDevicePackageUsingDELETE(1);
    expect(() => service.deleteDevicePackageUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteDevicePackageUsingDELETE.');
  });

  it('should handle getAllDevicePackagesUsingGET method call',()=>{
    service.getAllDevicePackagesUsingGET(1,2,['abc']);
  });

  it('should handle getDevicePackageUsingGET method call',()=>{
    service.getDevicePackageUsingGET(1);
    expect(() => service.getDevicePackageUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getDevicePackageUsingGET.');
  });

  it('should handle updateDevicePackageUsingPUT method call',()=>{
    const mockParam:DevicePackage = {
      packageData: undefined
    }
    service.updateDevicePackageUsingPUT(mockParam);
    expect(() => service.updateDevicePackageUsingPUT(null)).toThrowError('Required parameter devicePackage was null or undefined when calling updateDevicePackageUsingPUT.');
  });
});
