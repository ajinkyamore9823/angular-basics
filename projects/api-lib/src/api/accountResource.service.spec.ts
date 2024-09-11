import { TestBed } from '@angular/core/testing';
import { AccountResourceService } from "./accountResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("AccountResourceService", () => {
  let service: AccountResourceService;

  const httpClientStub = ()=>({
    post:(url,param1,object) =>({}),
    get:(url,param1) =>({}),
    delete:(url,param1) =>({}),
    patch:(url,param1) =>({}),
    put:(url,param1,object) =>({}),
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers : [
        AccountResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(AccountResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
