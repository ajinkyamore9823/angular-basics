import { TestBed } from '@angular/core/testing';
import { KdmServerResourceService } from "./kdmServerResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("KdmServerResourceService", () => {
  let service: KdmServerResourceService;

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
        KdmServerResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(KdmServerResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
