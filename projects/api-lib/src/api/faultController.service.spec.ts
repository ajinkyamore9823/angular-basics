import { TestBed } from '@angular/core/testing';
import { FaultControllerService } from "./faultController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("FaultControllerService", () => {
  let service: FaultControllerService;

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
        FaultControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(FaultControllerService);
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

  it('should handle getAllDevicesByResonCodeUsingGET method call',()=>{
    service.getAllDevicesByResonCodeUsingGET('1',1,2,['abc']);
    expect(() => service.getAllDevicesByResonCodeUsingGET(null)).toThrowError('Required parameter faultCode was null or undefined when calling getAllDevicesByResonCodeUsingGET.');
  });

  it('should handle getAllDevicesForActiveFaultUsingGET method call',()=>{
    service.getAllDevicesForActiveFaultUsingGET('1');
    expect(() => service.getAllDevicesForActiveFaultUsingGET(null)).toThrowError('Required parameter faultCode was null or undefined when calling getAllDevicesForActiveFaultUsingGET.');
  });

  it('should handle getAllFaultsUsingGET method call',()=>{
    service.getAllFaultsUsingGET(1);
    expect(() => service.getAllFaultsUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getAllFaultsUsingGET.');
  });

});
