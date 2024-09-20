import { TestBed } from '@angular/core/testing';
import { FleetResourceService } from "./fleetResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { FleetRequestDTO } from '../model/fleetRequestDTO';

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

  it('should handle canConsumeForm method call', () => {
    service['canConsumeForm'](['multipart/form-data']);
    service['canConsumeForm']([]);
  });

  it('should handle getActiveFaultsByFleetIdUsingGET method call',()=>{
    service.getActiveFaultsByFleetIdUsingGET(1);
    expect(() => service.getActiveFaultsByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getActiveFaultsByFleetIdUsingGET.');
  });

  it('should handle getActiveFaultsByVINUsingGET method call',()=>{
    service.getActiveFaultsByVINUsingGET('1');
    expect(() => service.getActiveFaultsByVINUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getActiveFaultsByVINUsingGET.');
  });

  it('should handle getAllFleetDetailsUsingGET method call',()=>{
    service.getAllFleetDetailsUsingGET();
  });

  it('should handle getAllVehicleHealthByFleetIdUsingGET method call',()=>{
    service.getAllVehicleHealthByFleetIdUsingGET(1);
    expect(() => service.getAllVehicleHealthByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getAllVehicleHealthByFleetIdUsingGET.');
  });

  it('should handle getAllVehiclePerformanceDetailsByFleetIdUsingGET method call',()=>{
    service.getAllVehiclePerformanceDetailsByFleetIdUsingGET(1);
    expect(() => service.getAllVehiclePerformanceDetailsByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getAllVehiclePerformanceDetailsByFleetIdUsingGET.');
  });

  it('should handle getFuelCostByFleetIdUsingGET method call',()=>{
    service.getFuelCostByFleetIdUsingGET(1);
    expect(() => service.getFuelCostByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getFuelCostByFleetIdUsingGET.');
  });

  it('should handle getLocationByFleetIdUsingGET method call',()=>{
    service.getLocationByFleetIdUsingGET(1);
    expect(() => service.getLocationByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getLocationByFleetIdUsingGET.');
  });

  it('should handle getPredictiveAnalyticsByFleetIdUsingGET method call',()=>{
    service.getPredictiveAnalyticsByFleetIdUsingGET(1);
    expect(() => service.getPredictiveAnalyticsByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getPredictiveAnalyticsByFleetIdUsingGET.');
  });

  it('should handle getResolutionByVinUsingGET method call',()=>{
    service.getResolutionByVinUsingGET('1');
    expect(() => service.getResolutionByVinUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getResolutionByVinUsingGET.');
  });

  it('should handle getServiceCostByFleetIdUsingGET method call',()=>{
    service.getServiceCostByFleetIdUsingGET(1);
    expect(() => service.getServiceCostByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getServiceCostByFleetIdUsingGET.');
  });

  it('should handle getSortedActiveFaultsByFleetIdUsingGET method call',()=>{
    service.getSortedActiveFaultsByFleetIdUsingGET(1);
    expect(() => service.getSortedActiveFaultsByFleetIdUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getSortedActiveFaultsByFleetIdUsingGET.');
  });

  it('should handle getTripsAndDistanceUsingGET method call',()=>{
    service.getTripsAndDistanceUsingGET(1);
    expect(() => service.getTripsAndDistanceUsingGET(null)).toThrowError('Required parameter fleetId was null or undefined when calling getTripsAndDistanceUsingGET.');
  });

  it('should handle getVehicleHealthByVinUsingGET method call',()=>{
    service.getVehicleHealthByVinUsingGET('1');
    expect(() => service.getVehicleHealthByVinUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getVehicleHealthByVinUsingGET.');
  });

  it('should handle saveFleetUsingPOST method call',()=>{
    const mockParam:FleetRequestDTO={
      fleetName: '',
      vins: []
    }
    service.saveFleetUsingPOST(mockParam);
    expect(() => service.saveFleetUsingPOST(null)).toThrowError('Required parameter requestDTO was null or undefined when calling saveFleetUsingPOST.');
  });

});
