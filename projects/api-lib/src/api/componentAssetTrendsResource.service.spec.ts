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
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(ComponentAssetTrendsResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
})