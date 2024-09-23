import { TestBed } from '@angular/core/testing';
import { GeofenceMasterControllerService } from "./geofenceMasterController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("GeofenceMasterControllerService", () => {
  let service: GeofenceMasterControllerService;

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
        GeofenceMasterControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(GeofenceMasterControllerService);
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

  it('should handle createAssetTypeUsingPOST method call',()=>{
    service.createAssetTypeUsingPOST({});
    expect(() => service.createAssetTypeUsingPOST(null)).toThrowError('Required parameter assetTypeReqDTO was null or undefined when calling createAssetTypeUsingPOST.');
  });

  it('should handle deleteAssetTypeByAssetTypeIdUsingDELETE method call',()=>{
    service.deleteAssetTypeByAssetTypeIdUsingDELETE(1);
    expect(() => service.deleteAssetTypeByAssetTypeIdUsingDELETE(null)).toThrowError('Required parameter assetTypeId was null or undefined when calling deleteAssetTypeByAssetTypeIdUsingDELETE.');
  });

  it('should handle getAllAssetTypesUsingGET method call',()=>{
    service.getAllAssetTypesUsingGET(1,2,['abc']);
  });

  it('should handle updateAssetTypeNameByAssetTypeIdUsingPUT method call',()=>{
    service.updateAssetTypeNameByAssetTypeIdUsingPUT(1,{});
    expect(() => service.updateAssetTypeNameByAssetTypeIdUsingPUT(null,{})).toThrowError('Required parameter assetTypeId was null or undefined when calling updateAssetTypeNameByAssetTypeIdUsingPUT.');
    expect(() => service.updateAssetTypeNameByAssetTypeIdUsingPUT(1,null)).toThrowError('Required parameter assetTypeUpdateDTO was null or undefined when calling updateAssetTypeNameByAssetTypeIdUsingPUT.');
  });

});
