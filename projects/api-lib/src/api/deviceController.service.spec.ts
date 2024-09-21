import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeviceControllerService } from "./deviceController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { AddHardwareComponentsToDeviceDTO, BASE_PATH, Configuration, CreateCustomerCnMappingDTO, DeviceFilterRequestDTO, DeviceGraphRequsetDTO, DevicePropertyDTO, DeviceSearchCriteria, UploadReqDTO } from 'api-lib'
import { CustomReportedDataReqDTO } from '../model/customReportedDataReqDTO';

describe("DeviceControllerService", () => {
  let service: DeviceControllerService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({subscribe: f=>f({})}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({dashboardMapServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        DeviceControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });

    service = TestBed.inject(DeviceControllerService);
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

  it('should handle addCACertificateMappingForCustomerUsingPOST method call',()=>{
    const mockParam:CreateCustomerCnMappingDTO = {
      cnName: ''
    }
    service.addCACertificateMappingForCustomerUsingPOST(mockParam,1);
    expect(() => service.addCACertificateMappingForCustomerUsingPOST(null,1)).toThrowError('Required parameter customerCnMappingDto was null or undefined when calling addCACertificateMappingForCustomerUsingPOST.');
    expect(() => service.addCACertificateMappingForCustomerUsingPOST(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling addCACertificateMappingForCustomerUsingPOST.');
  });

  it('should handle addHardwareComponetsUsingPOST method call',()=>{
    const mockParam:AddHardwareComponentsToDeviceDTO = {
      deviceId: 0,
      hardwareComponents: []
    }
    service.addHardwareComponetsUsingPOST(mockParam);
    expect(() => service.addHardwareComponetsUsingPOST(null)).toThrowError('Required parameter addHardwareComponentsToDeviceDTO was null or undefined when calling addHardwareComponetsUsingPOST.');
  });

  it('should handle createFilelUpldRequestUsingPOST method call',()=>{
    const mockParam:UploadReqDTO = {
      blobPath: '',
      customerId: 0,
      fileSize: 0,
      fileType: 'CONTENT_FILE',
      filename: ''
    }
    service.createFilelUpldRequestUsingPOST(mockParam);
    expect(() => service.createFilelUpldRequestUsingPOST(null)).toThrowError('Required parameter uploadReqDTO was null or undefined when calling createFilelUpldRequestUsingPOST.');
  });

  it('should handle downloadFileUsingGET method call',()=>{
    service.downloadFileUsingGET(1,'2','file-A','DEVICE_TYPE');
    expect(() => service.downloadFileUsingGET(null,'2','file-A')).toThrowError('Required parameter customerId was null or undefined when calling downloadFileUsingGET.');
    expect(() => service.downloadFileUsingGET(1,null,'file-A')).toThrowError('Required parameter fileId was null or undefined when calling downloadFileUsingGET.');
    expect(() => service.downloadFileUsingGET(1,'2',null)).toThrowError('Required parameter referenceDataFileType was null or undefined when calling downloadFileUsingGET.');
  });

  it('should handle getAllAgencyByCustomerIdUsingGET method call',()=>{
    service.getAllAgencyByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllAgencyByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllAgencyByCustomerIdUsingGET.');
  });

  it('should handle getAllAgencyUsingGET method call',()=>{
    service.getAllAgencyUsingGET(1,2,['abc']);
  });

  it('should handle getAllCustomersSummaryUsingGET method call',()=>{
    service.getAllCustomersSummaryUsingGET(1,2,['abc']);
  });

  it('should handle getAllDeviceLogicalComponentsUsingGET method call',()=>{
    service.getAllDeviceLogicalComponentsUsingGET(1,2,['abc']);
  });

  it('should handle getAllDeviceTwinReportedPropertiesUsingGET method call',()=>{
    service.getAllDeviceTwinReportedPropertiesUsingGET(1);
    expect(() => service.getAllDeviceTwinReportedPropertiesUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getAllDeviceTwinReportedPropertiesUsingGET.');
  });

  it('should handle getAllDevicesHubDetailsUsingPOST method call',()=>{
    const mockParam:DeviceFilterRequestDTO = {
    }
    service.getAllDevicesHubDetailsUsingPOST(mockParam,1,2,['abc']);
    expect(() => service.getAllDevicesHubDetailsUsingPOST(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getAllDevicesHubDetailsUsingPOST.');
  });

  it('should handle getAllDevicesUsingGET method call',()=>{
    service.getAllDevicesUsingGET({},1,2,['abc']);
    expect(() => service.getAllDevicesUsingGET(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getAllDevicesUsingGET.');
  });

  it('should handle getAllFacilityByCustomerIdUsingGET method call',()=>{
    service.getAllFacilityByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllFacilityByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllFacilityByCustomerIdUsingGET.');
  });

  it('should handle getAllFacilityUsingGET method call',()=>{
    service.getAllFacilityUsingGET(1,2,['abc']);
  });

  it('should handle getAllGateArrayByCustomerIdUsingGET method call',()=>{
    service.getAllGateArrayByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllGateArrayByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllGateArrayByCustomerIdUsingGET.');
  });

  it('should handle getAllGateArrayUsingGET method call',()=>{
    service.getAllGateArrayUsingGET(1,2,['abc']);
  });

  it('should handle getAllHardwareComponentsByDeviceIdUsingGET method call',()=>{
    service.getAllHardwareComponentsByDeviceIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllHardwareComponentsByDeviceIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getAllHardwareComponentsByDeviceIdUsingGET.');
  });

  it('should handle getAllOperatorByCustomerIdUsingGET method call',()=>{
    service.getAllOperatorByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllOperatorByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllOperatorByCustomerIdUsingGET.');
  });

  it('should handle getAllOperatorsUsingGET method call',()=>{
    service.getAllOperatorsUsingGET(1,2,['abc']);
  });

  it('should handle getAllStationByCustomerIdUsingGET method call',()=>{
    service.getAllStationByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllStationByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllStationByCustomerIdUsingGET.');
  });

  it('should handle getAllStationDevicePositionByCustomerIdUsingGET method call',()=>{
    service.getAllStationDevicePositionByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllStationDevicePositionByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllStationDevicePositionByCustomerIdUsingGET.');
  });

  it('should handle getAllStationDevicePositionUsingGET method call',()=>{
    service.getAllStationDevicePositionUsingGET(1,2,['abc']);
  });

  it('should handle getAllStationUsingGET method call',()=>{
    service.getAllStationUsingGET(1,2,['abc']);
  });

  it('should handle getAllSubStationByCustomerIdUsingGET method call',()=>{
    service.getAllSubStationByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllSubStationByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllSubStationByCustomerIdUsingGET.');
  });

  it('should handle getAllSubStationsUsingGET method call',()=>{
    service.getAllSubStationsUsingGET(1,2,['abc']);
  });

  it('should handle getAllToolTipByDeviceTypeUsingGET method call',()=>{
    service.getAllToolTipByDeviceTypeUsingGET('type1',1,2,['abc']);
    expect(() => service.getAllToolTipByDeviceTypeUsingGET(null)).toThrowError('Required parameter deviceType was null or undefined when calling getAllToolTipByDeviceTypeUsingGET.');
  });

  it('should handle getAllVehicleByCustomerIdUsingGET method call',()=>{
    service.getAllVehicleByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllVehicleByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllVehicleByCustomerIdUsingGET.');
  });

  it('should handle getAllVehicleDevicePositionByCustomerIdUsingGET method call',()=>{
    service.getAllVehicleDevicePositionByCustomerIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllVehicleDevicePositionByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllVehicleDevicePositionByCustomerIdUsingGET.');
  });

  it('should handle getAllVehicleDevicePositionUsingGET method call',()=>{
    service.getAllVehicleDevicePositionUsingGET(1,2,['abc']);
  });

  it('should handle getAllVehicleUsingGET method call',()=>{
    service.getAllVehicleUsingGET(1,2,['abc']);
  });

  it('should handle getApiAuthoritiesUsingGET method call',()=>{
    service.getApiAuthoritiesUsingGET();
  });

  it('should handle getCACertificateMappingForCustomerUsingGET method call',()=>{
    service.getCACertificateMappingForCustomerUsingGET(1);
    expect(() => service.getCACertificateMappingForCustomerUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getCACertificateMappingForCustomerUsingGET.');
  });

  it('should handle getCustomerSummaryByIdUsingGET method call',()=>{
    service.getCustomerSummaryByIdUsingGET(1);
    expect(() => service.getCustomerSummaryByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getCustomerSummaryByIdUsingGET.');
  });

  it('should handle getDeviceByIdUsingGET method call',()=>{
    service.getDeviceByIdUsingGET(1);
    expect(() => service.getDeviceByIdUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceByIdUsingGET.');
  });

  it('should handle getDeviceConfigPropertiesUsingGET method call',()=>{
    service.getDeviceConfigPropertiesUsingGET(1,2,['abc']);
  });

  it('should handle getDeviceDetailsBySearchCriteriaUsingPOST method call',()=>{
    const mockParam:DeviceSearchCriteria = {
      customerId: 0,
      deviceTypeId: 0
    }
    service.getDeviceDetailsBySearchCriteriaUsingPOST(mockParam,1,2,['abc']);
    expect(() => service.getDeviceDetailsBySearchCriteriaUsingPOST(null)).toThrowError('Required parameter filter was null or undefined when calling getDeviceDetailsBySearchCriteriaUsingPOST.');
  });

  it('should handle getDeviceDetailsBySearchUsingPOST method call',()=>{
    service.getDeviceDetailsBySearchUsingPOST({},1,2,['abc']);
    expect(() => service.getDeviceDetailsBySearchUsingPOST(null)).toThrowError('Required parameter filter was null or undefined when calling getDeviceDetailsBySearchUsingPOST.');
  });

  it('should handle getDeviceWithFilterUsingPOST method call',()=>{
    service.getDeviceWithFilterUsingPOST({});
    expect(() => service.getDeviceWithFilterUsingPOST(null)).toThrowError('Required parameter filter was null or undefined when calling getDeviceWithFilterUsingPOST.');
  });

  it('should handle getDeviceListUsingGET method call',()=>{
    service.getDeviceListUsingGET(1,2,['abc']);
  });

  it('should handle getDeviceLogicalComponentByDeviceTypeUsingGET method call',()=>{
    service.getDeviceLogicalComponentByDeviceTypeUsingGET('Type-A',1,2,['abc']);
    expect(() => service.getDeviceLogicalComponentByDeviceTypeUsingGET(null)).toThrowError('Required parameter deviceType was null or undefined when calling getDeviceLogicalComponentByDeviceTypeUsingGET.');
  });

  it('should handle getDevicePropertiesUsingGET method call',()=>{
    service.getDevicePropertiesUsingGET(1);
    expect(() => service.getDevicePropertiesUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getDevicePropertiesUsingGET.');
  });

  it('should handle getDeviceStatusCodesByDeviceTypeUsingGET method call',()=>{
    service.getDeviceStatusCodesByDeviceTypeUsingGET('Type-A',1,2,['abc']);
    expect(() => service.getDeviceStatusCodesByDeviceTypeUsingGET(null)).toThrowError('Required parameter deviceType was null or undefined when calling getDeviceStatusCodesByDeviceTypeUsingGET.');
  });

  it('should handle getDeviceStatusCodesUsingGET method call',()=>{
    service.getDeviceStatusCodesUsingGET(1,2,['abc']);
  });

  it('should handle getDeviceTwinReportedPropertiesUsingGET method call',()=>{
    service.getDeviceTwinReportedPropertiesUsingGET(1,'MockProperty');
    expect(() => service.getDeviceTwinReportedPropertiesUsingGET(null,'MockProperty')).toThrowError('Required parameter id was null or undefined when calling getDeviceTwinReportedPropertiesUsingGET.');
    expect(() => service.getDeviceTwinReportedPropertiesUsingGET(1,null)).toThrowError('Required parameter propertyName was null or undefined when calling getDeviceTwinReportedPropertiesUsingGET.');
  });

  it('should handle getEventDataForDeviceUsingGET method call',()=>{
    service.getEventDataForDeviceUsingGET(1);
    expect(() => service.getEventDataForDeviceUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getEventDataForDeviceUsingGET.');
  });

  it('should handle getGraphSummaryForDevicesUsingPOST method call',()=>{
    const mockParam:DeviceGraphRequsetDTO = {
    }
    service.getGraphSummaryForDevicesUsingPOST(mockParam);
    expect(() => service.getGraphSummaryForDevicesUsingPOST(null)).toThrowError('Required parameter requestDto was null or undefined when calling getGraphSummaryForDevicesUsingPOST.');
  });

  it('should handle getSpecifiedListOfCustomersUsingPOST method call',()=>{
    service.getSpecifiedListOfCustomersUsingPOST([1,2]);
    expect(() => service.getSpecifiedListOfCustomersUsingPOST(null)).toThrowError('Required parameter customerIds was null or undefined when calling getSpecifiedListOfCustomersUsingPOST.');
  });

  it('should handle getToolTipByDeviceTypeAndTwinLabelUsingGET method call',()=>{
    service.getToolTipByDeviceTypeAndTwinLabelUsingGET('deviceType','twinLabel');
    expect(() => service.getToolTipByDeviceTypeAndTwinLabelUsingGET(null,'twinLabel')).toThrowError('Required parameter deviceType was null or undefined when calling getToolTipByDeviceTypeAndTwinLabelUsingGET.');
    expect(() => service.getToolTipByDeviceTypeAndTwinLabelUsingGET('deviceType',null)).toThrowError('Required parameter twinLabel was null or undefined when calling getToolTipByDeviceTypeAndTwinLabelUsingGET.');
  });


  it('should handle initializeDeviceUsingPOST method call',()=>{
    service.initializeDeviceUsingPOST({});
    expect(() => service.initializeDeviceUsingPOST(null)).toThrowError('Required parameter deviceInitializeDTO was null or undefined when calling initializeDeviceUsingPOST.');
  });

  it('should handle registerDeviceUsingPOST method call',()=>{
    service.registerDeviceUsingPOST({});
    expect(() => service.registerDeviceUsingPOST(null)).toThrowError('Required parameter device was null or undefined when calling registerDeviceUsingPOST.');
  });

  it('should handle updateDeviceTwinPropertiesUsingPOST method call',()=>{
    const mockParam:DevicePropertyDTO = {
    }
    service.updateDeviceTwinPropertiesUsingPOST(mockParam,1,'MockProperty');
    expect(() => service.updateDeviceTwinPropertiesUsingPOST(null,1,'MockProperty')).toThrowError('Required parameter desiredData was null or undefined when calling updateDeviceTwinPropertiesUsingPOST.');
    expect(() => service.updateDeviceTwinPropertiesUsingPOST(mockParam,null,'MockProperty')).toThrowError('Required parameter id was null or undefined when calling updateDeviceTwinPropertiesUsingPOST.');
    expect(() => service.updateDeviceTwinPropertiesUsingPOST(mockParam,1,null)).toThrowError('Required parameter propertyName was null or undefined when calling updateDeviceTwinPropertiesUsingPOST.');
  });

  it('should handle updateDeviceUsingPOST method call',()=>{
    service.updateDeviceUsingPOST({});
    expect(() => service.updateDeviceUsingPOST(null)).toThrowError('Required parameter device was null or undefined when calling updateDeviceUsingPOST.');
  });

  it('should handle getActiveFaultsUsingGET method call',()=>{
    service.getActiveFaultsUsingGET(1,2,['abc']);
  });

  it('should handle getDeviceWithBusPositionUsingPOST method call',()=>{
    service.getDeviceWithBusPositionUsingPOST({},1,2,['abc']);
    expect(() => service.getDeviceWithBusPositionUsingPOST(null)).toThrowError('Required parameter filter was null or undefined when calling getDeviceWithBusPositionUsingPOST.');
  });

  it('should handle getDeviceHierarchyByDeviceIdUsingGET method call',()=>{
    service.getDeviceHierarchyByDeviceIdUsingGET(1);
    expect(() => service.getDeviceHierarchyByDeviceIdUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceHierarchyByDeviceIdUsingGET.');
  });

  it('should handle getDevicesWithPkgVersionIdUsingGET method call',()=>{
    service.getDevicesWithPkgVersionIdUsingGET(1,1,1,1,['abc']);
    expect(() => service.getDevicesWithPkgVersionIdUsingGET(null,1)).toThrowError('Required parameter customerId was null or undefined when calling getDevicesWithPkgVersionIdUsingGET.');
    expect(() => service.getDevicesWithPkgVersionIdUsingGET(1,null)).toThrowError('Required parameter packageVersionId was null or undefined when calling getDevicesWithPkgVersionIdUsingGET.');
  });

  describe('FileUpload',()=>{
    const file:Blob ={
      size: 0,
      type: '',
      arrayBuffer: function (): Promise<ArrayBuffer> {
        throw new Error('Function not implemented.');
      },
      slice: function (start?: number, end?: number, contentType?: string): Blob {
        throw new Error('Function not implemented.');
      },
      stream: function (): ReadableStream<Uint8Array> {
        throw new Error('Function not implemented.');
      },
      text: function (): Promise<string> {
        throw new Error('Function not implemented.');
      }
    };

    it('should handle uploadFileUsingPOST method call',()=>{
      service.uploadFileUsingPOST(file);
      spyOn(service,'canConsumeForm').and.returnValue(null);
      service.uploadFileUsingPOST(file);
    });
  
    it('should handle uploadTblDeviceFileUsingPOST method call',()=>{
      service.uploadTblDeviceFileUsingPOST(file);
      spyOn(service,'canConsumeForm').and.returnValue(null);
      service.uploadTblDeviceFileUsingPOST(file);
    });  

    it('should handle uploadTblFacilityFileUsingPOST method call',()=>{
      service.uploadTblFacilityFileUsingPOST(file);
      spyOn(service,'canConsumeForm').and.returnValue(null);
      service.uploadTblFacilityFileUsingPOST(file);
    });  

    it('should handle uploadTblOperatosFileUsingPOST method call',()=>{
      service.uploadTblOperatosFileUsingPOST(file);
      spyOn(service,'canConsumeForm').and.returnValue(null);
      service.uploadTblOperatosFileUsingPOST(file);
    });  

    it('should handle uploadTblVehicleFileUsingPOST method call',()=>{
      service.uploadTblVehicleFileUsingPOST(file);
      spyOn(service,'canConsumeForm').and.returnValue(null);
      service.uploadTblVehicleFileUsingPOST(file);
    });  
  });

  it('should handle updateDeviceByDeviceIdAndPropertyNameUsingPUT method call',()=>{
    // const mockParam:CustomReportedDataReqDTO={}
    service.updateDeviceByDeviceIdAndPropertyNameUsingPUT({},1,'type-A');
    expect(() => service.updateDeviceByDeviceIdAndPropertyNameUsingPUT(null,1,'type-A')).toThrowError('Required parameter cReportedDataDTO was null or undefined when calling updateDeviceByDeviceIdAndPropertyNameUsingPUT.');
    expect(() => service.updateDeviceByDeviceIdAndPropertyNameUsingPUT({},null,'type-A')).toThrowError('Required parameter deviceId was null or undefined when calling updateDeviceByDeviceIdAndPropertyNameUsingPUT.');
    expect(() => service.updateDeviceByDeviceIdAndPropertyNameUsingPUT({},1,null)).toThrowError('Required parameter propertyName was null or undefined when calling updateDeviceByDeviceIdAndPropertyNameUsingPUT.');
  });

  it('should handle getDeviceByIdAndPropertyNameUsingGET method call',()=>{
    service.getDeviceByIdAndPropertyNameUsingGET(1,'type-A');
    expect(() => service.getDeviceByIdAndPropertyNameUsingGET(null,'type-A')).toThrowError('Required parameter id was null or undefined when calling getDeviceByIdAndPropertyNameUsingGET.');
    expect(() => service.getDeviceByIdAndPropertyNameUsingGET(1,null)).toThrowError('Required parameter propertyName was null or undefined when calling getDeviceByIdAndPropertyNameUsingGET.');
  });

  it('should handle getIntermediateHierarchyUsingGET method call',()=>{
    service.getIntermediateHierarchyUsingGET(1,'type-A',1);
    expect(() => service.getIntermediateHierarchyUsingGET(null,'type-A',1)).toThrowError('Required parameter customerId was null or undefined when calling getIntermediateHierarchyUsingGET.');
    expect(() => service.getIntermediateHierarchyUsingGET(1,null,1)).toThrowError('Required parameter hierarchyType was null or undefined when calling getIntermediateHierarchyUsingGET.');
    expect(() => service.getIntermediateHierarchyUsingGET(1,'type-A',null)).toThrowError('Required parameter id was null or undefined when calling getIntermediateHierarchyUsingGET.');
  });

});
