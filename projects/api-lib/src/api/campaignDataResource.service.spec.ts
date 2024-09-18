import { TestBed } from '@angular/core/testing';
import { CampaignDataResourceService } from "./campaignDataResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';
import { CampaignApprovalReqDTO } from '../model/campaignApprovalReqDTO';

describe("CampaignDataResourceService", () => {
  let service: CampaignDataResourceService;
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
        CampaignDataResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CampaignDataResourceService);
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

  it('should handle getApiAuthoritiesUsingGET method call',()=>{
    service.getApiAuthoritiesUsingGET();
  });

  it('should handle getAllCampaignDataByFilterCriteriaUsingPOST method call',()=>{
    service.getAllCampaignDataByFilterCriteriaUsingPOST({},1,2,['abc']);
    expect(() => service.getAllCampaignDataByFilterCriteriaUsingPOST(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getAllCampaignDataByFilterCriteriaUsingPOST.');
  });

  it('should handle getCampaignDataUsingGET method call',()=>{
    service.getCampaignDataUsingGET(1);
    expect(() => service.getCampaignDataUsingGET(null)).toThrowError('Required parameter campaignId was null or undefined when calling getCampaignDataUsingGET.');
  });

  it('should handle checkCampaignSummaryByDeviceTypeUsingPOST method call',()=>{
    service.checkCampaignSummaryByDeviceTypeUsingPOST({});
    expect(() => service.checkCampaignSummaryByDeviceTypeUsingPOST(null)).toThrowError('Required parameter campaignSummaryReqDTO was null or undefined when calling checkCampaignSummaryByDeviceTypeUsingPOST.');
  });

  it('should handle getCampaignSummaryGraphUsingGET method call',()=>{
    service.getCampaignSummaryGraphUsingGET(1);
    expect(() => service.getCampaignSummaryGraphUsingGET(null)).toThrowError('Required parameter year was null or undefined when calling getCampaignSummaryGraphUsingGET.');
  });

  it('should handle approvePendingCampaignsUsingPOST method call',()=>{
    const newRoleDetails:CampaignApprovalReqDTO = {
      campaignIds: []
    }
    service.approvePendingCampaignsUsingPOST(newRoleDetails);
    expect(() => service.approvePendingCampaignsUsingPOST(null)).toThrowError('Required parameter campaignApprovalReqDTO was null or undefined when calling approvePendingCampaignsUsingPOST.');
  });

  it('should handle rejectPendingCampaignsUsingPOST method call',()=>{
    const newRoleDetails:CampaignApprovalReqDTO = {
      campaignIds: []
    }
    service.rejectPendingCampaignsUsingPOST(newRoleDetails);
    expect(() => service.rejectPendingCampaignsUsingPOST(null)).toThrowError('Required parameter campaignApprovalReqDTO was null or undefined when calling rejectPendingCampaignsUsingPOST.');
  });

  it('should handle getCampaignManagerDataUsingGET method call',()=>{
    service.getCampaignManagerDataUsingGET(1,['online']);
    expect(() => service.getCampaignManagerDataUsingGET(null,['online'])).toThrowError('Required parameter customerId was null or undefined when calling getCampaignManagerDataUsingGET.');
    expect(() => service.getCampaignManagerDataUsingGET(1,null)).toThrowError('Required parameter status was null or undefined when calling getCampaignManagerDataUsingGET.');
  });

  it('should handle getPauseCampaignManagerDataUsingGET method call',()=>{
    service.getPauseCampaignManagerDataUsingGET(1,'online');
    expect(() => service.getPauseCampaignManagerDataUsingGET(null,'online')).toThrowError('Required parameter customerId was null or undefined when calling getPauseCampaignManagerDataUsingGET.');
    expect(() => service.getPauseCampaignManagerDataUsingGET(1,null)).toThrowError('Required parameter status was null or undefined when calling getPauseCampaignManagerDataUsingGET.');
  });

  it('should handle getCampaignalertsUsingGET method call',()=>{
    service.getCampaignalertsUsingGET(1);
    expect(() => service.getCampaignalertsUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getCampaignalertsUsingGET.');
  }); 
});
