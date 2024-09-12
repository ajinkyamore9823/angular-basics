import { TestBed } from '@angular/core/testing';
import { AuditResourceService } from "./auditResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("AuditResourceService", () => {
  let service: AuditResourceService;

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
        AuditResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' }}
      ]
    });
    service = TestBed.inject(AuditResourceService);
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

  it('should handle deleteRoleUsingDELETE method call',()=>{
    service.getAllUsingGET(1,2,['a','b']);
  });

  it('should handle getTokenByRefreshTokenUsingPOST method call',()=>{
    service.getUsingGET(1);
    expect(() => service.getUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getUsingGET.');
  });
});
