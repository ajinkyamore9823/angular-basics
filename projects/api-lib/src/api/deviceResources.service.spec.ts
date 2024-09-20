import { TestBed } from '@angular/core/testing';
import { DeviceResourcesService } from "./deviceResources.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("DeviceResourcesService", () => {
  let service: DeviceResourcesService;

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
        DeviceResourcesService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DeviceResourcesService);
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

  it('should handle getDeviceEventsUsingPOST method call',()=>{
    service.getDeviceEventsUsingPOST('1',1,2,['abc']);
    expect(() => service.getDeviceEventsUsingPOST(null)).toThrowError('Required parameter serialNumber was null or undefined when calling getDeviceEventsUsingPOST.');
  });

  it('should handle getDownlaodUrlForFileUsingPOST method call',()=>{
    service.getDownlaodUrlForFileUsingPOST({},'1','typeA');
    expect(() => service.getDownlaodUrlForFileUsingPOST(null,'1','typeA')).toThrowError('Required parameter msgReq was null or undefined when calling getDownlaodUrlForFileUsingPOST.');
    expect(() => service.getDownlaodUrlForFileUsingPOST({},null,'typeA')).toThrowError('Required parameter serialNumber was null or undefined when calling getDownlaodUrlForFileUsingPOST.');
    expect(() => service.getDownlaodUrlForFileUsingPOST({},'1',null)).toThrowError('Required parameter type was null or undefined when calling getDownlaodUrlForFileUsingPOST.');
  });

  it('should handle getWithFilterCriteriaUsingPOST2 method call',()=>{
    service.getWithFilterCriteriaUsingPOST2({},'1','typeA',1,2,['abc']);
    expect(() => service.getWithFilterCriteriaUsingPOST2(null,'1','typeA')).toThrowError('Required parameter getDeviceWithFilterDTO was null or undefined when calling getWithFilterCriteriaUsingPOST2.');
    expect(() => service.getWithFilterCriteriaUsingPOST2({},null,'typeA')).toThrowError('Required parameter serialNumber was null or undefined when calling getWithFilterCriteriaUsingPOST2.');
    expect(() => service.getWithFilterCriteriaUsingPOST2({},'1',null)).toThrowError('Required parameter type was null or undefined when calling getWithFilterCriteriaUsingPOST2.');
  });

});
