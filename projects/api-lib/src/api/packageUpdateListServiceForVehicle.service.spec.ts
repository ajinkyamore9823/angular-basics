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
      request:(type,path,object) =>({})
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

  it('should handle canConsumeForm method call', () => {
    service['canConsumeForm'](['multipart/form-data']);
    service['canConsumeForm']([]);
  });

  it('should handle getAllPkgUpdate method call',()=>{
    service.getAllPkgUpdate('','');
    expect(() => service.getAllPkgUpdate(null,'')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getAllPkgUpdate.');
    expect(() => service.getAllPkgUpdate('',null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getAllPkgUpdate.');
  });

  it('should handle getAllUpdatePkg method call',()=>{
    service.getAllUpdatePkg('','');
    expect(() => service.getAllUpdatePkg(null,'')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getAllUpdatePkg.');
    expect(() => service.getAllUpdatePkg('',null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getAllUpdatePkg.');
  });

  it('should handle getUpdatePkgByPkgId method call',()=>{
    service.getUpdatePkgByPkgId('',1,'');
    expect(() => service.getUpdatePkgByPkgId(null,1,'')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getUpdatePkgByPkgId.');
    expect(() => service.getUpdatePkgByPkgId('',null,'')).toThrowError('Required parameter packageId was null or undefined when calling getUpdatePkgByPkgId.');
    expect(() => service.getUpdatePkgByPkgId('',1,null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getUpdatePkgByPkgId.');
  });

});
