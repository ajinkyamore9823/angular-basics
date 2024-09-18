import { TestBed } from '@angular/core/testing';
import { CheckPackageUpdateServiceForVehicleService } from "./checkPackageUpdateServiceForVehicle.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("CheckPackageUpdateServiceForVehicleService", () => {
  let service: CheckPackageUpdateServiceForVehicleService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
      request:(type,url,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({otaServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        CheckPackageUpdateServiceForVehicleService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(CheckPackageUpdateServiceForVehicleService);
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

  it('should handle getAllUpdatePkg method call',()=>{
    service.getAllUpdatePkg('att-1', 'type1');
    expect(() => service.getAllUpdatePkg(null,'type1')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getAllUpdatePkg.');
    expect(() => service.getAllUpdatePkg('att-1',null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getAllUpdatePkg.');
  });

});
