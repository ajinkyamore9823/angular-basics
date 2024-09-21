import { TestBed } from '@angular/core/testing';
import { DeviceUpdateResourceService } from "./deviceUpdateResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';
import { BlobDetailsReqDTO } from '../model/blobDetailsReqDTO';

describe("DeviceUpdateResourceService", () => {
  let service: DeviceUpdateResourceService;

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
        DeviceUpdateResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'abc' } }
      ]
    });
    service = TestBed.inject(DeviceUpdateResourceService);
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

  it('should handle getAllDeviceUpdatesUsingGET method call',()=>{
    service.getAllDeviceUpdatesUsingGET(1,2,['abc']);
  });

  it('should handle getDeviceUpdatesByCampaignIdAndBatchIdUsingGET method call',()=>{
    service.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(1,1,1,2,['abc']);
    expect(() => service.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(null,1)).toThrowError('Required parameter batchDetailId was null or undefined when calling getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.');
    expect(() => service.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET(1,null)).toThrowError('Required parameter campaignId was null or undefined when calling getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.');
  });

  it('should handle getDeviceCampaignsByCampaignIdUsingGET method call',()=>{
    service.getDeviceCampaignsByCampaignIdUsingGET(1,1,2,['abc']);
    expect(() => service.getDeviceCampaignsByCampaignIdUsingGET(null)).toThrowError('Required parameter campaignId was null or undefined when calling getDeviceCampaignsByCampaignIdUsingGET.');
  });

  it('should handle getDeviceSummaryByCampaignIdUsingGET method call',()=>{
    service.getDeviceSummaryByCampaignIdUsingGET(1,1,2,['abc']);
    expect(() => service.getDeviceSummaryByCampaignIdUsingGET(null)).toThrowError('Required parameter campaignId was null or undefined when calling getDeviceSummaryByCampaignIdUsingGET.');
  });

  it('should handle getSpecifiedListOfCustomersUsingPOST method call',()=>{
    service.getSpecifiedListOfCustomersUsingPOST([1,2,3]);
    expect(() => service.getSpecifiedListOfCustomersUsingPOST(null)).toThrowError('Required parameter campaignIds was null or undefined when calling getSpecifiedListOfCustomersUsingPOST.');
  });

  it('should handle updateStatusUsingPUT method call',()=>{
    service.updateStatusUsingPUT({});
    expect(() => service.updateStatusUsingPUT(null)).toThrowError('Required parameter updateDeviceStatus was null or undefined when calling updateStatusUsingPUT.');
  });

  it('should handle generateDownloadURLForBlobUsingPUT method call',()=>{
    const mockParam:BlobDetailsReqDTO ={
      blobName: '',
      blobUrl: ''
    }
    service.generateDownloadURLForBlobUsingPUT(mockParam);
    expect(() => service.generateDownloadURLForBlobUsingPUT(null)).toThrowError('Required parameter blobDetailsReqDTO was null or undefined when calling generateDownloadURLForBlobUsingPUT.');
  });
  

});
