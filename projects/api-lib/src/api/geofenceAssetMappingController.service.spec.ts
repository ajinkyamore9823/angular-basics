import { TestBed } from '@angular/core/testing';
import { GeofenceAssetMappingControllerService } from "./geofenceAssetMappingController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, GeofenceAssetMapppingReqDTO } from 'api-lib';

describe("GeofenceAssetMappingControllerService", () => {
  let service: GeofenceAssetMappingControllerService;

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
        GeofenceAssetMappingControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(GeofenceAssetMappingControllerService);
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

  it('should handle createGeofenceAssetMappingUsingPOST method call',()=>{
    const mockParam:GeofenceAssetMapppingReqDTO = {
    }
    service.createGeofenceAssetMappingUsingPOST(mockParam);
    expect(() => service.createGeofenceAssetMappingUsingPOST(null)).toThrowError('Required parameter geofenceAssetMapppingReqDTO was null or undefined when calling createGeofenceAssetMappingUsingPOST.');
  });

  it('should handle deleteGeofenceAssetMappingByAssetIdUsingDELETE method call',()=>{
    service.deleteGeofenceAssetMappingByAssetIdUsingDELETE('1',1);
    expect(() => service.deleteGeofenceAssetMappingByAssetIdUsingDELETE(null,1)).toThrowError('Required parameter assetId was null or undefined when calling deleteGeofenceAssetMappingByAssetIdUsingDELETE.');
    expect(() => service.deleteGeofenceAssetMappingByAssetIdUsingDELETE('1',null)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteGeofenceAssetMappingByAssetIdUsingDELETE.');
  });

  it('should handle deleteGeofenceAssetMappingUsingDELETE method call',()=>{
    service.deleteGeofenceAssetMappingUsingDELETE(1);
    expect(() => service.deleteGeofenceAssetMappingUsingDELETE(null)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteGeofenceAssetMappingUsingDELETE.');
  });

  it('should handle getAllGeofenceAssetMappingUsingGET method call',()=>{
    service.getAllGeofenceAssetMappingUsingGET(1,1,2,['abc']);
    expect(() => service.getAllGeofenceAssetMappingUsingGET(null)).toThrowError('Required parameter geofenceId was null or undefined when calling getAllGeofenceAssetMappingUsingGET.');
  });

  it('should handle deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT method call',()=>{
    service.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT({},1);
    expect(() => service.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT(null,1)).toThrowError('Required parameter deleteAssetMappingsReqDTO was null or undefined when calling deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT.');
    expect(() => service.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT({},null)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT.');
  });
  
});
