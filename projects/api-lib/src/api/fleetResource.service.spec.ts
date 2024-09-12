import { TestBed } from '@angular/core/testing';
import { FleetResourceService } from "./fleetResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("FleetResourceService", () => {
  let service: FleetResourceService;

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
        FleetResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(FleetResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
