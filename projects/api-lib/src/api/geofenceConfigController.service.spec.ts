import { TestBed } from '@angular/core/testing';
import { GeofenceConfigControllerService } from "./geofenceConfigController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, GeofenceAssetMapppingReqDTO, GeofenceConfigurationRequestDTO, UpdateGeofenceConfigurationRequestDTO } from 'api-lib';

describe("GeofenceConfigControllerService", () => {
  let service: GeofenceConfigControllerService;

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
        GeofenceConfigControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(GeofenceConfigControllerService);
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

  it('should handle activateGeofenceConfigurationUsingPUT method call',()=>{
    service.activateGeofenceConfigurationUsingPUT(1);
    expect(() => service.activateGeofenceConfigurationUsingPUT(null)).toThrowError('Required parameter geofenceId was null or undefined when calling activateGeofenceConfigurationUsingPUT.');
  });

  it('should handle createGeofenceConfigurationUsingPOST method call',()=>{
    const mockParam:GeofenceConfigurationRequestDTO={
      alertType: '',
      coverageUnit: '',
      coverageValue: 0,
      customerId: 0,
      geofenceName: '',
      geofenceShape: '',
      geofenceShapeJson: undefined,
      location: '',
      startDate: '',
      violationType: ''
    }
    service.createGeofenceConfigurationUsingPOST(mockParam);
    expect(() => service.createGeofenceConfigurationUsingPOST(null)).toThrowError('Required parameter requestDTO was null or undefined when calling createGeofenceConfigurationUsingPOST.');
  });

  it('should handle deactivateGeofenceConfigurationUsingPUT method call',()=>{
    service.deactivateGeofenceConfigurationUsingPUT(1);
    expect(() => service.deactivateGeofenceConfigurationUsingPUT(null)).toThrowError('Required parameter geofenceId was null or undefined when calling deactivateGeofenceConfigurationUsingPUT.');
  });

  it('should handle deleteGeofenceConfigurationUsingDELETE method call',()=>{
    service.deleteGeofenceConfigurationUsingDELETE(1);
    expect(() => service.deleteGeofenceConfigurationUsingDELETE(null)).toThrowError('Required parameter geofenceId was null or undefined when calling deleteGeofenceConfigurationUsingDELETE.');
  });

  it('should handle updateGeofenceConfigurationUsingPOST method call',()=>{
    const mockParam:UpdateGeofenceConfigurationRequestDTO={
      alertType: '',
      coverageUnit: '',
      coverageValue: 0,
      geofenceId: 0,
      geofenceShape: '',
      geofenceShapeJson: undefined,
      location: ''
    }
    service.updateGeofenceConfigurationUsingPOST(mockParam);
    expect(() => service.updateGeofenceConfigurationUsingPOST(null)).toThrowError('Required parameter requestDTO was null or undefined when calling updateGeofenceConfigurationUsingPOST.');
  });

  it('should handle viewAllGeofenceConfigurationUsingGET method call',()=>{
    service.viewAllGeofenceConfigurationUsingGET();
  });

  it('should handle viewAllNonDeletedGeofenceConfigurationByCustomerIdUsingGET method call',()=>{
    service.viewAllNonDeletedGeofenceConfigurationByCustomerIdUsingGET(1);
    expect(() => service.viewAllNonDeletedGeofenceConfigurationByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling viewAllNonDeletedGeofenceConfigurationByCustomerIdUsingGET.');
  });

  it('should handle viewGeofenceConfigurationUsingGET method call',()=>{
    service.viewGeofenceConfigurationUsingGET(1);
    expect(() => service.viewGeofenceConfigurationUsingGET(null)).toThrowError('Required parameter geofenceId was null or undefined when calling viewGeofenceConfigurationUsingGET.');
  });

  it('should handle getAllNonDeletedGeofenceConfigurationUsingGET method call',()=>{
    service.getAllNonDeletedGeofenceConfigurationUsingGET(1);
    expect(() => service.getAllNonDeletedGeofenceConfigurationUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllNonDeletedGeofenceConfigurationUsingGET.');
  });

  it('should handle viewAllNonDeletedGeofenceConfigurationUsingGET method call',()=>{
    service.viewAllNonDeletedGeofenceConfigurationUsingGET(6);
    expect(() => service.viewAllNonDeletedGeofenceConfigurationUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling viewAllNonDeletedGeofenceConfigurationUsingGET.');
  });

});
