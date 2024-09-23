import { TestBed } from '@angular/core/testing';
import { KdmServerResourceService } from "./kdmServerResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { OtaMessageRequestDTO } from '../model/otaMessageRequestDTO';
import { UpdateVehicleStatusDTO } from '../model/updateVehicleStatusDTO';

describe("KdmServerResourceService", () => {
  let service: KdmServerResourceService;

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
        KdmServerResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(KdmServerResourceService);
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

  it('should handle bindQueueToExchangeUsingPOST method call',()=>{
    service.bindQueueToExchangeUsingPOST('zxc','zxc');
    expect(() => service.bindQueueToExchangeUsingPOST(null,'asc')).toThrowError('Required parameter campaignId was null or undefined when calling bindQueueToExchangeUsingPOST.');
    expect(() => service.bindQueueToExchangeUsingPOST('axc',null)).toThrowError('Required parameter queueName was null or undefined when calling bindQueueToExchangeUsingPOST.');
  });

  it('should handle createExchangeUsingPOST method call',()=>{
    service.createExchangeUsingPOST('zxc');
    expect(() => service.createExchangeUsingPOST(null)).toThrowError('Required parameter campaignId was null or undefined when calling createExchangeUsingPOST.');
  });

  it('should handle createQueueUsingPOST method call',()=>{
    service.createQueueUsingPOST('zxc');
    expect(() => service.createQueueUsingPOST(null)).toThrowError('Required parameter emailId was null or undefined when calling createQueueUsingPOST.');
  });

  it('should handle deleteExchangeUsingDELETE method call',()=>{
    service.deleteExchangeUsingDELETE('zxc');
    expect(() => service.deleteExchangeUsingDELETE(null)).toThrowError('Required parameter campaignId was null or undefined when calling deleteExchangeUsingDELETE.');
  });

  it('should handle getActiveUpdateForDevicesUsingGET method call',()=>{
    service.getActiveUpdateForDevicesUsingGET('zxc','device_id');
    expect(() => service.getActiveUpdateForDevicesUsingGET(null,'device_id')).toThrowError('Required parameter deviceAttribute was null or undefined when calling getActiveUpdateForDevicesUsingGET.');
    expect(() => service.getActiveUpdateForDevicesUsingGET('axc',null)).toThrowError('Required parameter deviceAttributeType was null or undefined when calling getActiveUpdateForDevicesUsingGET.');
  });

  it('should handle getActiveUpdatesForVehiclesUsingGET method call',()=>{
    service.getActiveUpdatesForVehiclesUsingGET('zxc','vehicle_id');
    expect(() => service.getActiveUpdatesForVehiclesUsingGET(null,'vehicle_id')).toThrowError('Required parameter vehicleAttribute was null or undefined when calling getActiveUpdatesForVehiclesUsingGET.');
    expect(() => service.getActiveUpdatesForVehiclesUsingGET('axc',null)).toThrowError('Required parameter vehicleAttributeType was null or undefined when calling getActiveUpdatesForVehiclesUsingGET.');
  });

  it('should handle publishMessageUsingPOST method call',()=>{
    const mockParam:OtaMessageRequestDTO ={
      campaignId: 0,
      message: ''
    }
    service.publishMessageUsingPOST(mockParam);
    expect(() => service.publishMessageUsingPOST(null)).toThrowError('Required parameter otaMessageRequestDTO was null or undefined when calling publishMessageUsingPOST.');
  });

  it('should handle unbindQueueFromExchangeUsingPOST method call',()=>{
    service.unbindQueueFromExchangeUsingPOST('aca','asd');
    expect(() => service.unbindQueueFromExchangeUsingPOST(null,'asad')).toThrowError('Required parameter campaignId was null or undefined when calling unbindQueueFromExchangeUsingPOST.');
    expect(() => service.unbindQueueFromExchangeUsingPOST('asad',null)).toThrowError('Required parameter queueName was null or undefined when calling unbindQueueFromExchangeUsingPOST.');
  });

  it('should handle updateDeviceStatusUsingPUT method call',()=>{
    service.updateDeviceStatusUsingPUT({});
    expect(() => service.updateDeviceStatusUsingPUT(null)).toThrowError('Required parameter updateDeviceStatusDTO was null or undefined when calling updateDeviceStatusUsingPUT.');
  });

  it('should handle updateVehicleOTAStatusUsingPUT method call',()=>{
    const mockParam:UpdateVehicleStatusDTO ={
      vin: '',
      deviceId: 0
    }
    service.updateVehicleOTAStatusUsingPUT(mockParam);
    expect(() => service.updateVehicleOTAStatusUsingPUT(null)).toThrowError('Required parameter updateVehicleStatusDTO was null or undefined when calling updateVehicleOTAStatusUsingPUT.');
  });


});
