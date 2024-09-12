import { TestBed } from '@angular/core/testing';
import { BatchDetailResourceService } from "./batchDetailResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("BatchDetailResourceService", () => {
  let service: BatchDetailResourceService;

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
        BatchDetailResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' }}
      ]
    });

    service = TestBed.inject(BatchDetailResourceService);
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

  it('should handle getPendingBatchDevicesUsingGET method call',()=>{
    service.getPendingBatchDevicesUsingGET(1,1,1,2,['a','b']);
    expect(() => service.getPendingBatchDevicesUsingGET(null,1)).toThrowError('Required parameter batchDetailId was null or undefined when calling getPendingBatchDevicesUsingGET.');
    expect(() => service.getPendingBatchDevicesUsingGET(1,null)).toThrowError('Required parameter campaignId was null or undefined when calling getPendingBatchDevicesUsingGET.');
  });

  it('should handle executeCampaignBatchUsingPOST method call',()=>{
    service.executeCampaignBatchUsingPOST(1,1);
    expect(() => service.executeCampaignBatchUsingPOST(null,1)).toThrowError('Required parameter batchDetailId was null or undefined when calling executeCampaignBatchUsingPOST.');
    expect(() => service.executeCampaignBatchUsingPOST(1,null)).toThrowError('Required parameter campaignId was null or undefined when calling executeCampaignBatchUsingPOST.');
  });

  it('should handle getBatchDetailsByCampaignIdUsingGET method call',()=>{
    service.getBatchDetailsByCampaignIdUsingGET(1,'abc@email.com');
    expect(() => service.getBatchDetailsByCampaignIdUsingGET(null,'abc@email.com')).toThrowError('Required parameter campaignId was null or undefined when calling getBatchDetailsByCampaignIdUsingGET.');
    expect(() => service.getBatchDetailsByCampaignIdUsingGET(1,null)).toThrowError('Required parameter emailId was null or undefined when calling getBatchDetailsByCampaignIdUsingGET.');
  });
});
