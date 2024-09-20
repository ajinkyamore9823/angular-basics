import { TestBed } from '@angular/core/testing';
import { GeofenceUserMappingControllerService } from "./geofenceUserMappingController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';

describe("GeofenceUserMappingControllerService", () => {
  let service: GeofenceUserMappingControllerService;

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
        GeofenceUserMappingControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(GeofenceUserMappingControllerService);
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

  it('should handle createGeofenceUserMappingUsingPOST method call',()=>{
    service.createGeofenceUserMappingUsingPOST({});
    expect(() => service.createGeofenceUserMappingUsingPOST(null)).toThrowError('Required parameter geofenceUserMappingReqDTO was null or undefined when calling createGeofenceUserMappingUsingPOST.');
  });

  it('should handle deleteAllGeofenceUsersMappingUsingDELETE method call',()=>{
    service.deleteAllGeofenceUsersMappingUsingDELETE(1);
    expect(() => service.deleteAllGeofenceUsersMappingUsingDELETE(null)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteAllGeofenceUsersMappingUsingDELETE.');
  });

  it('should handle deleteGeofenceUserMappingByUserIdUsingDELETE method call',()=>{
    service.deleteGeofenceUserMappingByUserIdUsingDELETE(1,1);
    expect(() => service.deleteGeofenceUserMappingByUserIdUsingDELETE(null,1)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteGeofenceUserMappingByUserIdUsingDELETE.');
    expect(() => service.deleteGeofenceUserMappingByUserIdUsingDELETE(1,null)).toThrowError('Required parameter userId was null or undefined when calling deleteGeofenceUserMappingByUserIdUsingDELETE.');
  });

  it('should handle getAllGeofenceUserMappingUsingGET method call',()=>{
    service.getAllGeofenceUserMappingUsingGET(1,2,['abc']);
  });

  it('should handle getListGeofenceUsersMappingByGeofenceIdUsingGET method call',()=>{
    service.getListGeofenceUsersMappingByGeofenceIdUsingGET(1);
    expect(() => service.getListGeofenceUsersMappingByGeofenceIdUsingGET(null)).toThrowError('Required parameter geofenceId was null or undefined when calling getListGeofenceUsersMappingByGeofenceIdUsingGET.');
  });

});
