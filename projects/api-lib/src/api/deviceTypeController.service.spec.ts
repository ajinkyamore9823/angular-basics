import { TestBed } from '@angular/core/testing';
import { DeviceTypeControllerService } from "./deviceTypeController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, DeviceRequestDTO, DeviceTypeRequestDTO, HardwareManifestJson, UpdateDeviceTypeDTO, UpdateDeviceTypeRequestDTO, WriteBackCommandsDTO } from 'api-lib';

describe("DeviceTypeControllerService", () => {
  let service: DeviceTypeControllerService;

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
        DeviceTypeControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DeviceTypeControllerService);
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

  it('should handle createDeviceTypeUsingPOST method call',()=>{
    const mockParam:DeviceTypeRequestDTO = {
      acronym: '',
      customerId: 0,
      deviceType: '',
      deviceTypeName: '',
      otaTypeId: 0,
      protocolId: 0
    }
    service.createDeviceTypeUsingPOST(mockParam);
    expect(() => service.createDeviceTypeUsingPOST(null)).toThrowError('Required parameter deviceTypeRequestDTO was null or undefined when calling createDeviceTypeUsingPOST.');
  });

  it('should handle getDeviceByDeviceTypeUsingPOST method call',()=>{
    const mockParam:DeviceRequestDTO = {
    }
    service.getDeviceByDeviceTypeUsingPOST(mockParam);
    expect(() => service.getDeviceByDeviceTypeUsingPOST(null)).toThrowError('Required parameter updateDeviceDTO was null or undefined when calling getDeviceByDeviceTypeUsingPOST.');
  });

  it('should handle getDeviceTypeByIdUsingGET method call',()=>{
    service.getDeviceTypeByIdUsingGET(1);
    expect(() => service.getDeviceTypeByIdUsingGET(null)).toThrowError('Required parameter deviceTypeId was null or undefined when calling getDeviceTypeByIdUsingGET.');
  });

  it('should handle getDeviceTypesUsingGET method call',()=>{
    service.getDeviceTypesUsingGET(1,1,2,['abc']);
    expect(() => service.getDeviceTypesUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getDeviceTypesUsingGET.');
  });

  it('should handle getHardwareComponentsForDeviceTypeUsingGET method call',()=>{
    service.getHardwareComponentsForDeviceTypeUsingGET(1);
    expect(() => service.getHardwareComponentsForDeviceTypeUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getHardwareComponentsForDeviceTypeUsingGET.');
  });

  it('should handle getWbCommandsForDeviceTypeUsingGET method call',()=>{
    service.getWbCommandsForDeviceTypeUsingGET(1);
    expect(() => service.getWbCommandsForDeviceTypeUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getWbCommandsForDeviceTypeUsingGET.');
  });

  it('should handle mapHardwareComponentsToDeviceTypeUsingPOST method call',()=>{
    const mockParam:HardwareManifestJson[] = []
    service.mapHardwareComponentsToDeviceTypeUsingPOST(mockParam,1);
    expect(() => service.mapHardwareComponentsToDeviceTypeUsingPOST(null,1)).toThrowError('Required parameter hardwareComponents was null or undefined when calling mapHardwareComponentsToDeviceTypeUsingPOST.');
    expect(() => service.mapHardwareComponentsToDeviceTypeUsingPOST(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling mapHardwareComponentsToDeviceTypeUsingPOST.');
  });

  it('should handle mapWriteBackCommandsToDeviceTypeUsingPOST method call',()=>{
    const mockParam:WriteBackCommandsDTO[] = []
    service.mapWriteBackCommandsToDeviceTypeUsingPOST(1,mockParam);
    expect(() => service.mapWriteBackCommandsToDeviceTypeUsingPOST(null,mockParam)).toThrowError('Required parameter id was null or undefined when calling mapWriteBackCommandsToDeviceTypeUsingPOST.');
    expect(() => service.mapWriteBackCommandsToDeviceTypeUsingPOST(1,null)).toThrowError('Required parameter writeBackCommand was null or undefined when calling mapWriteBackCommandsToDeviceTypeUsingPOST.');
  });

  it('should handle updateDeviceTypeUsingPOST method call',()=>{
    const mockParam:UpdateDeviceTypeDTO = {
      packageVersionId: 0
    }
    service.updateDeviceTypeUsingPOST('type-A',mockParam);
    expect(() => service.updateDeviceTypeUsingPOST(null,mockParam)).toThrowError('Required parameter deviceType was null or undefined when calling updateDeviceTypeUsingPOST.');
    expect(() => service.updateDeviceTypeUsingPOST('type-A',null)).toThrowError('Required parameter updateDto was null or undefined when calling updateDeviceTypeUsingPOST.');
  });

  it('should handle updateDeviceTypeUsingPUT method call',()=>{
    const mockParam:UpdateDeviceTypeRequestDTO = {
    }
    service.updateDeviceTypeUsingPUT(1,mockParam);
    expect(() => service.updateDeviceTypeUsingPUT(null,mockParam)).toThrowError('Required parameter deviceTypeId was null or undefined when calling updateDeviceTypeUsingPUT.');
    expect(() => service.updateDeviceTypeUsingPUT(1,null)).toThrowError('Required parameter updateDeviceTypeRequestDTO was null or undefined when calling updateDeviceTypeUsingPUT.');
  });

});
