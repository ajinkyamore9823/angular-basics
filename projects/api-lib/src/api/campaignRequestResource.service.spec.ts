import { TestBed } from '@angular/core/testing';
import { CampaignRequestResourceService } from "./campaignRequestResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, CampaignGroupInitDTO, CampaignInitReqDTO, Configuration } from 'api-lib';
import { CampaignCreateReqDTO } from 'api-lib/model/campaignCreateReqDTO';


describe("CampaignRequestResourceService", () => {
  let service: CampaignRequestResourceService;
  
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
        CampaignRequestResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CampaignRequestResourceService);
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

  it('should handle createCampaignRequestDevicesUsingPOST method call',()=>{
    const newRoleDetails:CampaignInitReqDTO = {
      filterCriteria: '',
      title: ''
    };

    service.createCampaignRequestDevicesUsingPOST(newRoleDetails);
    expect(() => service.createCampaignRequestDevicesUsingPOST(null)).toThrowError('Required parameter request was null or undefined when calling createCampaignRequestDevicesUsingPOST.');
  });

  it('should handle createCampaignRequestGroupUsingPOST method call',()=>{
    const param:CampaignGroupInitDTO = {
      title: ''
    };

    service.createCampaignRequestGroupUsingPOST(1,param);
    expect(() => service.createCampaignRequestGroupUsingPOST(null,param)).toThrowError('Required parameter deviceGroupId was null or undefined when calling createCampaignRequestGroupUsingPOST.');
    expect(() => service.createCampaignRequestGroupUsingPOST(1,null)).toThrowError('Required parameter request was null or undefined when calling createCampaignRequestGroupUsingPOST.');
  });

  it('should handle createCampaignRequestUsingPOST method call',()=>{
    const param:CampaignCreateReqDTO = {
      activationTime: undefined,
      assetSelectionStrategy: '',
      batchCount: 0,
      batchExecutionThreshold: 0,
      campaignPriority: '',
      contentType: 'SOFTWARE',
      customerId: 0,
      deviceDTOList: [],
      filterCriteria: '',
      orchestrationStrategy: '',
      orchestrationType: '',
      otaCampaignType: '',
      packageId: [],
      retryCount: 0,
      targetType: '',
      targetTypeId: 0,
      title: ''
    };

    service.createCampaignRequestUsingPOST(param);
    expect(() => service.createCampaignRequestUsingPOST(null)).toThrowError('Required parameter campaignCreateReqDTO was null or undefined when calling createCampaignRequestUsingPOST.');
  });

  it('should handle createVehiclesCampaignRequestUsingPOST method call',()=>{
    const obj:CampaignInitReqDTO = {
      filterCriteria: '',
      title: ''
    };

    service.createVehiclesCampaignRequestUsingPOST(obj);
    expect(() => service.createVehiclesCampaignRequestUsingPOST(null)).toThrowError('Required parameter request was null or undefined when calling createVehiclesCampaignRequestUsingPOST.');
  });

  it('should handle deleteCampaignRequestUsingDELETE method call',()=>{
    service.deleteCampaignRequestUsingDELETE(1);
    expect(() => service.deleteCampaignRequestUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteCampaignRequestUsingDELETE.');
  });

  it('should handle getAllCampaignReqWithFilterUsingPOST method call',()=>{
    service.getAllCampaignReqWithFilterUsingPOST({},1,2,['online']);
    expect(() => service.getAllCampaignReqWithFilterUsingPOST(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getAllCampaignReqWithFilterUsingPOST.');
  });

  it('should handle getAllCampaignRequestsDetailsUsingGET method call',()=>{
    service.getAllCampaignRequestsDetailsUsingGET(1,2,['online']);
  });

  it('should handle getCampaignRequestDetailsUsingGET method call',()=>{
    service.getCampaignRequestDetailsUsingGET(1);
    expect(() => service.getCampaignRequestDetailsUsingGET(null)).toThrowError('Required parameter requestId was null or undefined when calling getCampaignRequestDetailsUsingGET.');
  });

  it('should handle getCampaignRequestStatusUsingGET method call',()=>{
    service.getCampaignRequestStatusUsingGET(1);
    expect(() => service.getCampaignRequestStatusUsingGET(null)).toThrowError('Required parameter requestId was null or undefined when calling getCampaignRequestStatusUsingGET.');
  });
});
