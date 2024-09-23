import { TestBed } from '@angular/core/testing';
import { HubConnStringControllerService } from "./hubConnStringController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("HubConnStringControllerService", () => {
  let service: HubConnStringControllerService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });

    TestBed.configureTestingModule({
      providers : [
        HubConnStringControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(HubConnStringControllerService);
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

  it('should handle createHubDetailsUsingPOST method call',()=>{
    service.createHubDetailsUsingPOST({});
    expect(() => service.createHubDetailsUsingPOST(null)).toThrowError('Required parameter hubDetailDTO was null or undefined when calling createHubDetailsUsingPOST.');
  });

  it('should handle getHubDetailsByIdUsingGET method call',()=>{
    service.getHubDetailsByIdUsingGET(1);
    expect(() => service.getHubDetailsByIdUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getHubDetailsByIdUsingGET.');
  });


});
