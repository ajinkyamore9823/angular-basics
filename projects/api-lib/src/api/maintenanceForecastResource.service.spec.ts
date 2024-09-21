import { TestBed } from '@angular/core/testing';
import { MaintenanceForecastResourceService } from "./maintenanceForecastResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { CryptoServiceService } from 'common-lib';

describe("MaintenanceForecastResourceService", () => {
  let service: MaintenanceForecastResourceService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({maintenanceServiceBasePath:'basePath'})
    });

    TestBed.configureTestingModule({
      providers : [
        MaintenanceForecastResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(MaintenanceForecastResourceService);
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

  it('should handle getForecastByAssetUsingPOST method call',()=>{
    service.getForecastByAssetUsingPOST([1,2,3]);
  });

  it('should handle getForecastCountUsingGET method call',()=>{
    service.getForecastCountUsingGET('','');
    expect(() => service.getForecastCountUsingGET(null,'')).toThrowError('Required parameter fromDate was null or undefined when calling getForecastCountUsingGET.');
    expect(() => service.getForecastCountUsingGET('',null)).toThrowError('Required parameter toDate was null or undefined when calling getForecastCountUsingGET.');
  });

  it('should handle getForecastUsingGET method call',()=>{
    service.getForecastUsingGET('','','','');
    expect(() => service.getForecastUsingGET(null,'')).toThrowError('Required parameter fromDate was null or undefined when calling getForecastUsingGET.');
    expect(() => service.getForecastUsingGET('',null)).toThrowError('Required parameter toDate was null or undefined when calling getForecastUsingGET.');
  });


});
