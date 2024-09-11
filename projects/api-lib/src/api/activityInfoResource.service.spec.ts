import { TestBed } from '@angular/core/testing';
import { ActivityInfoResourceService } from "./activityInfoResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { LocalStorageService, CryptoServiceService } from 'common-lib';

describe("ActivityInfoResourceService", () => {
  let service: ActivityInfoResourceService;


  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });

    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({activityServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        ActivityInfoResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(ActivityInfoResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
