import { TestBed } from '@angular/core/testing';
import { PackageUpdateListServiceForVehicleService } from "./packageUpdateListServiceForVehicle.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { CryptoServiceService } from 'common-lib';

describe("PackageUpdateListServiceForVehicleService", () => {
  let service: PackageUpdateListServiceForVehicleService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({otaServiceBasePath:'basePath'})
    });

    TestBed.configureTestingModule({
      providers : [
        PackageUpdateListServiceForVehicleService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(PackageUpdateListServiceForVehicleService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
