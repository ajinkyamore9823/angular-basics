import { TestBed } from '@angular/core/testing';
import { DtcControllerService } from "./dtcController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("DtcControllerService", () => {
  let service: DtcControllerService;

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
        DtcControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DtcControllerService);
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

  it('should handle getActiveDTCFleetUsingGET method call',()=>{
    service.getActiveDTCFleetUsingGET('1');
    expect(() => service.getActiveDTCFleetUsingGET(null)).toThrowError('Required parameter fleetPoolId was null or undefined when calling getActiveDTCFleetUsingGET.');
  });

  it('should handle getActiveDTCFleetUsingPOST method call',()=>{
    service.getActiveDTCFleetUsingPOST({});
    expect(() => service.getActiveDTCFleetUsingPOST(null)).toThrowError('Required parameter fleetPoolIds was null or undefined when calling getActiveDTCFleetUsingPOST.');
  });

  it('should handle getActiveDTCOnVehicleListUsingPOST method call',()=>{
    service.getActiveDTCOnVehicleListUsingPOST({});
    expect(() => service.getActiveDTCOnVehicleListUsingPOST(null)).toThrowError('Required parameter vehicleRegNoList was null or undefined when calling getActiveDTCOnVehicleListUsingPOST.');
  });

  it('should handle getActiveDTCOnVehicleUsingGET method call',()=>{
    service.getActiveDTCOnVehicleUsingGET('1');
    expect(() => service.getActiveDTCOnVehicleUsingGET(null)).toThrowError('Required parameter registrationNo was null or undefined when calling getActiveDTCOnVehicleUsingGET.');
  });

  it('should handle getAllVehicleActiveDTCUsingGET method call',()=>{
    service.getAllVehicleActiveDTCUsingGET(1,2,['abc']);
  });

  it('should handle getDtcByAreaUsingGET method call',()=>{
    service.getDtcByAreaUsingGET('1.2','1.2','5',1,2,['abc']);
    expect(() => service.getDtcByAreaUsingGET(null,'1.2','5')).toThrowError('Required parameter lat was null or undefined when calling getDtcByAreaUsingGET.');
    expect(() => service.getDtcByAreaUsingGET('1',null,'5')).toThrowError('Required parameter longi was null or undefined when calling getDtcByAreaUsingGET.');
    expect(() => service.getDtcByAreaUsingGET('1','1.2',null)).toThrowError('Required parameter radius was null or undefined when calling getDtcByAreaUsingGET.');
  });

  it('should handle getHistoricDTCOnVehicleByTimerangeUsingGET method call',()=>{
    service.getHistoricDTCOnVehicleByTimerangeUsingGET('','','');
    expect(() => service.getHistoricDTCOnVehicleByTimerangeUsingGET(null,'','')).toThrowError('Required parameter fromDate was null or undefined when calling getHistoricDTCOnVehicleByTimerangeUsingGET.');
    expect(() => service.getHistoricDTCOnVehicleByTimerangeUsingGET('',null,'')).toThrowError('Required parameter registrationNo was null or undefined when calling getHistoricDTCOnVehicleByTimerangeUsingGET.');
    expect(() => service.getHistoricDTCOnVehicleByTimerangeUsingGET('','',null)).toThrowError('Required parameter toDate was null or undefined when calling getHistoricDTCOnVehicleByTimerangeUsingGET.');
  });

  it('should handle getRegions method call',()=>{
    service.getRegions();
  });

  it('should handle resetDTCbyDTCIdUsingPOST method call',()=>{
    service.resetDTCbyDTCIdUsingPOST({});
    expect(() => service.resetDTCbyDTCIdUsingPOST(null)).toThrowError('Required parameter resetDtcDto was null or undefined when calling resetDTCbyDTCIdUsingPOST.');
  });

  it('should handle resetDTCbyVehicleIdUsingPOST method call',()=>{
    service.resetDTCbyVehicleIdUsingPOST({});
    expect(() => service.resetDTCbyVehicleIdUsingPOST(null)).toThrowError('Required parameter resetVehicleDtcDto was null or undefined when calling resetDTCbyVehicleIdUsingPOST.');
  });

});
