import { TestBed } from '@angular/core/testing';
import { ContentDataResourceService } from "./contentDataResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, ContentCreateDTO, ContentData, ContentFlUpdateDTO, ContentUpdateDTO, UpdateContentDataDTO } from 'api-lib';

describe("ContentDataResourceService", () => {
  let service: ContentDataResourceService;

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
        ContentDataResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(ContentDataResourceService);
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

  it('should handle addContentFlDetailsUsingPOST method call',()=>{
    const mockParam:ContentFlUpdateDTO = {}
    service.addContentFlDetailsUsingPOST(mockParam,1);
    expect(() => service.addContentFlDetailsUsingPOST(null,1)).toThrowError('Required parameter contentFlUpdateDTO was null or undefined when calling addContentFlDetailsUsingPOST.');
    expect(() => service.addContentFlDetailsUsingPOST(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling addContentFlDetailsUsingPOST.');
  });

  it('should handle addContentUsingPOST method call',()=>{
    const mockParam:ContentCreateDTO = {
      filename: '',
      version: ''
    }
    service.addContentUsingPOST(mockParam);
    expect(() => service.addContentUsingPOST(null)).toThrowError('Required parameter contentCreateDTO was null or undefined when calling addContentUsingPOST.');
  });

  it('should handle createContentDataUsingPOST method call',()=>{
    service.createContentDataUsingPOST({});
    expect(() => service.createContentDataUsingPOST(null)).toThrowError('Required parameter contentDataDTO was null or undefined when calling createContentDataUsingPOST.');
  });

  it('should handle createContentUsingPOST method call',()=>{
    service.createContentUsingPOST({});
    expect(() => service.createContentUsingPOST(null)).toThrowError('Required parameter contentDataDTO was null or undefined when calling createContentUsingPOST.');
  });

  it('should handle deleteContentDataUsingDELETE method call',()=>{
    service.deleteContentDataUsingDELETE(1);
    expect(() => service.deleteContentDataUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteContentDataUsingDELETE.');
  });

  it('should handle deleteContentUsingDELETE method call',()=>{
    service.deleteContentUsingDELETE(1);
    expect(() => service.deleteContentUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteContentUsingDELETE.');
  });

  it('should handle getAllContentDataUsingGET method call',()=>{
    service.getAllContentDataUsingGET(1,2,['abc']);
  });

  it('should handle getAllContentUsingGET method call',()=>{
    service.getAllContentUsingGET(1,2,['abc']);
  });

  it('should handle getAllContentWithFilterUsingGET method call',()=>{
    service.getAllContentWithFilterUsingGET('mockContent',1,2,['abc']);
    expect(() => service.getAllContentWithFilterUsingGET(null)).toThrowError('Required parameter contSearchDTO was null or undefined when calling getAllContentWithFilterUsingGET.');
  });

  it('should handle getAllPackagesTagsUsingGET method call',()=>{
    service.getAllPackagesTagsUsingGET('tag');
  });

  it('should handle getAllSummaryUsingGET method call',()=>{
    service.getAllSummaryUsingGET(1,2,['abc']);
  });

  it('should handle getContentByIdUsingGET method call',()=>{
    service.getContentByIdUsingGET(1);
    expect(() => service.getContentByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentByIdUsingGET.');
  });

  it('should handle getContentBySearchCriteriaUsingGET method call',()=>{
    service.getContentBySearchCriteriaUsingGET('Type-1', 'Mock Content', 'Mock Target');
    expect(() => service.getContentBySearchCriteriaUsingGET(null)).toThrowError('Required parameter deviceType was null or undefined when calling getContentBySearchCriteriaUsingGET.');
  });

  it('should handle getContentDataByIdUsingGET method call',()=>{
    service.getContentDataByIdUsingGET(1);
    expect(() => service.getContentDataByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentDataByIdUsingGET.');
  });

  it('should handle getContentDataUsingGET method call',()=>{
    service.getContentDataUsingGET(1);
    expect(() => service.getContentDataUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentDataUsingGET.');
  });

  it('should handle getContentDataUsingGET1 method call',()=>{
    service.getContentDataUsingGET1(1,2,['abc']);
  });

  it('should handle getContentSmyByIdUsingGET method call',()=>{
    service.getContentSmyByIdUsingGET(1);
    expect(() => service.getContentSmyByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentSmyByIdUsingGET.');
  });

  it('should handle getTagsByPackageUsingGET method call',()=>{
    service.getTagsByPackageUsingGET(1,1,2,['abc']);
    expect(() => service.getTagsByPackageUsingGET(null)).toThrowError('Required parameter contentId was null or undefined when calling getTagsByPackageUsingGET.');
  });

  it('should handle updateContentDataUsingPUT method call',()=>{
    const mockParam:ContentData ={
      createdBy: '',
      createdOn: undefined,
      id: 0
    }
    service.updateContentDataUsingPUT(mockParam);
    expect(() => service.updateContentDataUsingPUT(null)).toThrowError('Required parameter contentData was null or undefined when calling updateContentDataUsingPUT.');
  });

  it('should handle updateContentDataUsingPUT1 method call',()=>{
    const mockParam:UpdateContentDataDTO ={
    }
    service.updateContentDataUsingPUT1(mockParam);
    expect(() => service.updateContentDataUsingPUT1(null)).toThrowError('Required parameter updateContentDataDTO was null or undefined when calling updateContentDataUsingPUT1.');
  });

  it('should handle updateContentUsingPUT method call',()=>{
    const mockParam:ContentUpdateDTO ={
      version: ''
    }
    service.updateContentUsingPUT(mockParam);
    expect(() => service.updateContentUsingPUT(null)).toThrowError('Required parameter contentUpdateDTO was null or undefined when calling updateContentUsingPUT.');
  });

});
