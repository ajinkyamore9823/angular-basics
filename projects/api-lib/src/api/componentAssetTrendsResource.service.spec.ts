import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from "@angular/core/testing";
import { ComponentAssetTrendsResourceService } from "./componentAssetTrendsResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("ComponentAssetTrendsResourceService", () => {
  let service: ComponentAssetTrendsResourceService;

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
        ComponentAssetTrendsResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(ComponentAssetTrendsResourceService);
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

  it('should handle getComponentRulTrendsUsingGET method call',()=>{
    service.getComponentRulTrendsUsingGET(1,'campaign');
    expect(() => service.getComponentRulTrendsUsingGET(null,'campaign')).toThrowError('Required parameter assetId was null or undefined when calling getComponentRulTrendsUsingGET.');
    expect(() => service.getComponentRulTrendsUsingGET(1,null)).toThrowError('Required parameter componentName was null or undefined when calling getComponentRulTrendsUsingGET.');
  });

  it('should handle getComponentTrendsUsingGET method call',()=>{
    service.getComponentTrendsUsingGET(1,'campaign','10-10-2022','10-10-2023');
    expect(() => service.getComponentTrendsUsingGET(null,'campaign','10-10-2022','10-10-2023')).toThrowError('Required parameter assetId was null or undefined when calling getComponentTrendsUsingGET.');
    expect(() => service.getComponentTrendsUsingGET(1,null,'10-10-2022','10-10-2023')).toThrowError('Required parameter componentName was null or undefined when calling getComponentTrendsUsingGET.');
    expect(() => service.getComponentTrendsUsingGET(1,'campaign',null,'10-10-2023')).toThrowError('Required parameter fromDate was null or undefined when calling getComponentTrendsUsingGET.');
    expect(() => service.getComponentTrendsUsingGET(1,'campaign','10-10-2022',null)).toThrowError('Required parameter toDate was null or undefined when calling getComponentTrendsUsingGET.');
  });

  it('should handle getComponentVariableTrendsUsingGET method call',()=>{
    service.getComponentVariableTrendsUsingGET(1,'campaign');
    expect(() => service.getComponentVariableTrendsUsingGET(null,'campaign')).toThrowError('Required parameter assetId was null or undefined when calling getComponentVariableTrendsUsingGET.');
    expect(() => service.getComponentVariableTrendsUsingGET(1,null)).toThrowError('Required parameter componentName was null or undefined when calling getComponentVariableTrendsUsingGET.');
  });

})