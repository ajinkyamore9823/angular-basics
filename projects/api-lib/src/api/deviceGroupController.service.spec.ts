import { TestBed } from '@angular/core/testing';
import { DeviceGroupControllerService } from "./deviceGroupController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, DeviceGroupCriteriaDTO } from 'api-lib';

describe("DeviceGroupControllerService", () => {
  let service: DeviceGroupControllerService;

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
        DeviceGroupControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(DeviceGroupControllerService);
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

  it('should handle addDevicesForDeviceGroupByListUsingPUT method call',()=>{
    service.addDevicesForDeviceGroupByListUsingPUT(1,'DEVICE_ID',{});
    expect(() => service.addDevicesForDeviceGroupByListUsingPUT(null,'DEVICE_ID',{})).toThrowError('Required parameter deviceGroupId was null or undefined when calling addDevicesForDeviceGroupByListUsingPUT.');
    expect(() => service.addDevicesForDeviceGroupByListUsingPUT(1,null,{})).toThrowError('Required parameter deviceAttribute was null or undefined when calling addDevicesForDeviceGroupByListUsingPUT.');
    expect(() => service.addDevicesForDeviceGroupByListUsingPUT(1,'DEVICE_ID',null)).toThrowError('Required parameter reqLists was null or undefined when calling addDevicesForDeviceGroupByListUsingPUT.');
  });

  it('should handle createDeviceGroupUsingPOST method call',()=>{
    service.createDeviceGroupUsingPOST({});
    expect(() => service.createDeviceGroupUsingPOST(null)).toThrowError('Required parameter deviceGroupDTO was null or undefined when calling createDeviceGroupUsingPOST.');
  });


  it('should handle createGroupFilterCriteriaUsingPOST method call',()=>{
    const mockParam:DeviceGroupCriteriaDTO ={
      filterCriteria: ''
    }
    service.createGroupFilterCriteriaUsingPOST(mockParam);
    expect(() => service.createGroupFilterCriteriaUsingPOST(null)).toThrowError('Required parameter deviceGroupCriteriaDTO was null or undefined when calling createGroupFilterCriteriaUsingPOST.');
  });


  it('should handle deleteDeviceGroupsUsingDELETE method call',()=>{
    service.deleteDeviceGroupsUsingDELETE(1);
    expect(() => service.deleteDeviceGroupsUsingDELETE(null)).toThrowError('Required parameter deviceGroupId was null or undefined when calling deleteDeviceGroupsUsingDELETE.');
  });


  it('should handle getDeviceGroupByIdUsingGET method call',()=>{
    service.getDeviceGroupByIdUsingGET(1);
    expect(() => service.getDeviceGroupByIdUsingGET(null)).toThrowError('Required parameter deviceGroupId was null or undefined when calling getDeviceGroupByIdUsingGET.');
  });

  it('should handle getDeviceGroupSummaryUsingGET method call',()=>{
    service.getDeviceGroupSummaryUsingGET(1,1,2,['abc']);
    expect(() => service.getDeviceGroupSummaryUsingGET(null)).toThrowError('Required parameter deviceGroupId was null or undefined when calling getDeviceGroupSummaryUsingGET.');
  });

  it('should handle getDeviceGroupsByDeviceUsingGET method call',()=>{
    service.getDeviceGroupsByDeviceUsingGET(1);
    expect(() => service.getDeviceGroupsByDeviceUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceGroupsByDeviceUsingGET.');
  });

  it('should handle getDeviceGroupsUsingGET method call',()=>{
    service.getDeviceGroupsUsingGET(1,2,['abc']);
  });

  it('should handle getDevicesWithFilterUsingPOST method call',()=>{
    service.getDevicesWithFilterUsingPOST({},1,2,['abc']);
    expect(() => service.getDevicesWithFilterUsingPOST(null)).toThrowError('Required parameter deviceFilterDTO was null or undefined when calling getDevicesWithFilterUsingPOST.');
  });

  it('should handle removeDevicesFilterUsingPUT method call',()=>{
    service.removeDevicesFilterUsingPUT(1,{});
    expect(() => service.removeDevicesFilterUsingPUT(null,{})).toThrowError('Required parameter deviceGroupId was null or undefined when calling removeDevicesFilterUsingPUT.');
    expect(() => service.removeDevicesFilterUsingPUT(1,null)).toThrowError('Required parameter filterCriteria was null or undefined when calling removeDevicesFilterUsingPUT.');
  });

  it('should handle removeDevicesFromDeviceGroupByListUsingPUT method call',()=>{
    service.removeDevicesFromDeviceGroupByListUsingPUT(1,'DEVICE_ID',{});
    expect(() => service.removeDevicesFromDeviceGroupByListUsingPUT(null,'DEVICE_ID',{})).toThrowError('Required parameter deviceGroupId was null or undefined when calling removeDevicesFromDeviceGroupByListUsingPUT.');
    expect(() => service.removeDevicesFromDeviceGroupByListUsingPUT(1,null,{})).toThrowError('Required parameter deviceAttribute was null or undefined when calling removeDevicesFromDeviceGroupByListUsingPUT.');
    expect(() => service.removeDevicesFromDeviceGroupByListUsingPUT(1,'DEVICE_ID',null)).toThrowError('Required parameter reqLists was null or undefined when calling removeDevicesFromDeviceGroupByListUsingPUT.');
  });


  it('should handle searchDevicesByFiterCriteriaUsingPOST method call',()=>{
    service.searchDevicesByFiterCriteriaUsingPOST({},1,2,['abc']);
    expect(() => service.searchDevicesByFiterCriteriaUsingPOST(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling searchDevicesByFiterCriteriaUsingPOST.');
  });

  it('should handle updateDeviceGroupUsingPOST method call',()=>{
    service.updateDeviceGroupUsingPOST({});
    expect(() => service.updateDeviceGroupUsingPOST(null)).toThrowError('Required parameter deviceGroupDTO was null or undefined when calling updateDeviceGroupUsingPOST.');
  });

  it('should handle updateDeviceGroupUsingPUT method call',()=>{
    service.updateDeviceGroupUsingPUT(1,{});
    expect(() => service.updateDeviceGroupUsingPUT(null,{})).toThrowError('Required parameter deviceGroupId was null or undefined when calling updateDeviceGroupUsingPUT.');
    expect(() => service.updateDeviceGroupUsingPUT(1,null)).toThrowError('Required parameter filterCriteria was null or undefined when calling updateDeviceGroupUsingPUT.');
  });

  it('should handle updateDeviceGroupUsingPUT1 method call',()=>{
    service.updateDeviceGroupUsingPUT1(1,{});
    expect(() => service.updateDeviceGroupUsingPUT1(null,{})).toThrowError('Required parameter deviceGroupId was null or undefined when calling updateDeviceGroupUsingPUT1.');
    expect(() => service.updateDeviceGroupUsingPUT1(1,null)).toThrowError('Required parameter updateDeviceGroupDTO was null or undefined when calling updateDeviceGroupUsingPUT1.');
  });

});
