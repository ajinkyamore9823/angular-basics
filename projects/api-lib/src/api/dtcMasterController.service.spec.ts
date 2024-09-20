import { TestBed } from '@angular/core/testing';
import { DtcMasterControllerService } from "./dtcMasterController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("DtcMasterControllerService", () => {
  let service: DtcMasterControllerService;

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
        DtcMasterControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DtcMasterControllerService);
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

  it('should handle getAllResolutionDetailsUsingGET method call',()=>{
    service.getAllResolutionDetailsUsingGET(1,2,['abc']);
  });

  it('should handle getResolutionDetailsByResonCodeUsingGET method call',()=>{
    service.getResolutionDetailsByResonCodeUsingGET('123',1,2,['abc']);
    expect(() => service.getResolutionDetailsByResonCodeUsingGET(null)).toThrowError('Required parameter dtcCode was null or undefined when calling getResolutionDetailsByResonCodeUsingGET.');
  });

});
