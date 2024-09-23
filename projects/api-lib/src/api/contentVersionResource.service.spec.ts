import { TestBed } from '@angular/core/testing';
import { ContentVersionResourceService } from "./contentVersionResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, ContentSearchFilterDTO, CreateContentVersionDTO, UpdateContentVersionDTO } from 'api-lib';

describe("ContentVersionResourceService", () => {
  let service: ContentVersionResourceService;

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
        ContentVersionResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(ContentVersionResourceService);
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

  it('should handle createContentVersionUsingPOST method call',()=>{
    const mockParam:CreateContentVersionDTO = {
      activationTime: undefined,
      contentDataId: 0,
      description: '',
      version: ''
    }
    service.createContentVersionUsingPOST(mockParam);
    expect(() => service.createContentVersionUsingPOST(null)).toThrowError('Required parameter createContentVersionDTO was null or undefined when calling createContentVersionUsingPOST.');
  });

  it('should handle deleteContentVersionUsingDELETE method call',()=>{
    service.deleteContentVersionUsingDELETE(1);
    expect(() => service.deleteContentVersionUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteContentVersionUsingDELETE.');
  });


  it('should handle getContentBySearchParamUsingPOST method call',()=>{
    service.getContentBySearchParamUsingPOST('config-1','content-1','file-1',2,'v1','title');
    expect(() => service.getContentBySearchParamUsingPOST(null,'content-1','file-1',2,'v1')).toThrowError('Required parameter configurationType was null or undefined when calling getContentBySearchParamUsingPOST.');
    expect(() => service.getContentBySearchParamUsingPOST('config-1',null,'file-1',2,'v1')).toThrowError('Required parameter contentType was null or undefined when calling getContentBySearchParamUsingPOST.');
    expect(() => service.getContentBySearchParamUsingPOST('config-1','content-1',null,2,'v1')).toThrowError('Required parameter filename was null or undefined when calling getContentBySearchParamUsingPOST.');
    expect(() => service.getContentBySearchParamUsingPOST('config-1','content-1','file-1',null,'v1')).toThrowError('Required parameter filesize was null or undefined when calling getContentBySearchParamUsingPOST.');
    expect(() => service.getContentBySearchParamUsingPOST('config-1','content-1','file-1',2,null)).toThrowError('Required parameter version was null or undefined when calling getContentBySearchParamUsingPOST.');
  });

  it('should handle getContentBySearchParameterUsingPOST method call',()=>{
    service.getContentBySearchParameterUsingPOST(1,'file-1','v2');
    expect(() => service.getContentBySearchParameterUsingPOST(null)).toThrowError('Required parameter targetTypeId was null or undefined when calling getContentBySearchParameterUsingPOST.');
  });

  it('should handle getContentVersionByIdUsingGET method call',()=>{
    service.getContentVersionByIdUsingGET(1);
    expect(() => service.getContentVersionByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentVersionByIdUsingGET.');
  });

  it('should handle getContentVersionBySearchCriteriaUsingGET method call',()=>{
    service.getContentVersionBySearchCriteriaUsingGET('content1','target-1','targ2');
  });

  it('should handle getContentVersionUsingGET method call',()=>{
    service.getContentVersionUsingGET(1,2,['abc']);
  });

  it('should handle getContentVersionWithFilterUsingPOST method call',()=>{
    const mockParam:ContentSearchFilterDTO = {
      filterCriteria: ''
    }
    service.getContentVersionWithFilterUsingPOST(mockParam,1,2,['abc']);
    expect(()=>service.getContentVersionWithFilterUsingPOST(null)).toThrowError('Required parameter contentSearchFilterDTO was null or undefined when calling getContentVersionWithFilterUsingPOST.')
  });

  it('should handle getContentVersionsForContentUsingGET method call',()=>{
    service.getContentVersionsForContentUsingGET(1,1,2,['abc']);
    expect(()=>service.getContentVersionsForContentUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentVersionsForContentUsingGET.')
  });

  it('should handle updateContentVersionUsingPUT method call',()=>{
    const mockParam:UpdateContentVersionDTO = {}
    service.updateContentVersionUsingPUT(mockParam)
    expect(()=>service.updateContentVersionUsingPUT(null)).toThrowError('Required parameter updateContentVersionDTO was null or undefined when calling updateContentVersionUsingPUT.')
  });

});
