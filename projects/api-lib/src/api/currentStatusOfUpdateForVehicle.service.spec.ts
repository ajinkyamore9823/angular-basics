import { TestBed } from '@angular/core/testing';
import { CurrentStatusOfUpdateForVehicleService } from "./currentStatusOfUpdateForVehicle.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("CurrentStatusOfUpdateForVehicleService", () => {
  let service: CurrentStatusOfUpdateForVehicleService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
      request:(url,param1,object)=>({})
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({otaServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        CurrentStatusOfUpdateForVehicleService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CurrentStatusOfUpdateForVehicleService);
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

  it('should handle getUpdateStatus method call',()=>{
    service.getUpdateStatus('vehicleAttribute','vehicleAttributeType');
    expect(() => service.getUpdateStatus(null,'vehicleAttributeType')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getUpdateStatus.');
    expect(() => service.getUpdateStatus('vehicleAttribute',null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getUpdateStatus.');
  });

  it('should handle getUpdateStatusByPkgId method call',()=>{
    service.getUpdateStatusByPkgId('vehicleAttribute',1,'vehicleAttributeType');
    expect(() => service.getUpdateStatusByPkgId(null,1,'vehicleAttributeType')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getUpdateStatusByPkgId.');
    expect(() => service.getUpdateStatusByPkgId('vehicleAttribute',null,'vehicleAttributeType')).toThrowError('Required parameter packageId was null or undefined when calling getUpdateStatusByPkgId.');
    expect(() => service.getUpdateStatusByPkgId('vehicleAttribute',1,null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getUpdateStatusByPkgId.');
  });

});
