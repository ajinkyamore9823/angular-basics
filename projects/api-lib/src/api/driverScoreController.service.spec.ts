import { TestBed } from '@angular/core/testing';
import { DriverScoreControllerService } from "./driverScoreController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("DriverScoreControllerService", () => {
  let service: DriverScoreControllerService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({dashboardMapServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        DriverScoreControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DriverScoreControllerService);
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

  it('should handle getAllAlertsByDriverUsingGET method call',()=>{
    service.getAllAlertsByDriverUsingGET(1);
    expect(() => service.getAllAlertsByDriverUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getAllAlertsByDriverUsingGET.');
  });

  it('should handle getAllTripsByDriverIdUsingGET method call',()=>{
    service.getAllTripsByDriverIdUsingGET(1);
    expect(() => service.getAllTripsByDriverIdUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getAllTripsByDriverIdUsingGET.');
  });

  it('should handle getAllVINsByDriverIdUsingGET method call',()=>{
    service.getAllVINsByDriverIdUsingGET(1);
    expect(() => service.getAllVINsByDriverIdUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getAllVINsByDriverIdUsingGET.');
  });

  it('should handle getAllVehiclesByDriverIdUsingGET method call',()=>{
    service.getAllVehiclesByDriverIdUsingGET(1);
    expect(() => service.getAllVehiclesByDriverIdUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getAllVehiclesByDriverIdUsingGET.');
  });

  it('should handle getDriverDetailsUsingGET method call',()=>{
    service.getDriverDetailsUsingGET(1);
    expect(() => service.getDriverDetailsUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getDriverDetailsUsingGET.');
  });

  it('should handle getDriverScoreUsingGET method call',()=>{
    service.getDriverScoreUsingGET(1);
    expect(() => service.getDriverScoreUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getDriverScoreUsingGET.');
  });

  it('should handle getDriverStatsByDriverIdUsingGET method call',()=>{
    service.getDriverStatsByDriverIdUsingGET(1);
    expect(() => service.getDriverStatsByDriverIdUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getDriverStatsByDriverIdUsingGET.');
  });

  it('should handle getAllFaultsByDriverUsingGET method call',()=>{
    service.getAllFaultsByDriverUsingGET(1);
    expect(() => service.getAllFaultsByDriverUsingGET(null)).toThrowError('Required parameter driverId was null or undefined when calling getAllFaultsByDriverUsingGET.');
  });

});
