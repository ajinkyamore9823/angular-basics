import { TestBed } from '@angular/core/testing';
import { OtaTypeResourceService } from "./otaTypeResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { OtaTypeReqDTO } from '../model/otaTypeReqDTO';

describe("OtaTypeResourceService", () => {
  let service: OtaTypeResourceService;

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
        OtaTypeResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(OtaTypeResourceService);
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

  it('should handle createOtaTypeUsingPOST method call',()=>{
    const mockParam:OtaTypeReqDTO={
      otaTypeName: ''
    }
    service.createOtaTypeUsingPOST(mockParam);
    expect(() => service.createOtaTypeUsingPOST(null)).toThrowError('Required parameter otaTypeReqDTO was null or undefined when calling createOtaTypeUsingPOST.');
  });

  it('should handle deleteOtaTypeUsingDELETE method call',()=>{
    service.deleteOtaTypeUsingDELETE(1);
    expect(() => service.deleteOtaTypeUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteOtaTypeUsingDELETE.');
  });

  it('should handle disableOtaTypeUsingDELETE method call',()=>{
    service.disableOtaTypeUsingDELETE(1);
    expect(() => service.disableOtaTypeUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling disableOtaTypeUsingDELETE.');
  });

  it('should handle getAllOtaTypeUsingGET method call',()=>{
    service.getAllOtaTypeUsingGET(1,2,['abc']);
  });

  it('should handle getOtaTypeUsingGET method call',()=>{
    service.getOtaTypeUsingGET(1);
    expect(() => service.getOtaTypeUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getOtaTypeUsingGET.');
  });

  it('should handle updateOtaTypeUsingPUT method call',()=>{
    service.updateOtaTypeUsingPUT({});
    expect(() => service.updateOtaTypeUsingPUT(null)).toThrowError('Required parameter otaTypeUpdateDTO was null or undefined when calling updateOtaTypeUsingPUT.');
  });


});
