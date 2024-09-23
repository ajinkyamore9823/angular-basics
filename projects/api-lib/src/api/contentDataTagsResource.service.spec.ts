import { TestBed } from '@angular/core/testing';
import { ContentDataTagsResourceService } from "./contentDataTagsResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, ContentDataTags } from 'api-lib';

describe("ContentDataTagsResourceService", () => {
  let service: ContentDataTagsResourceService;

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
        ContentDataTagsResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(ContentDataTagsResourceService);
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

  it('should handle createContentDataTagsUsingPOST method call',()=>{
    const mockParam:ContentDataTags = {
      contentDataId: 0,
      tagId: 0
    }
    service.createContentDataTagsUsingPOST(mockParam);
    expect(() => service.createContentDataTagsUsingPOST(null)).toThrowError('Required parameter contentDataTags was null or undefined when calling createContentDataTagsUsingPOST.');
  });

  it('should handle deleteContentDataTagsUsingDELETE method call',()=>{
    service.deleteContentDataTagsUsingDELETE(1);
    expect(() => service.deleteContentDataTagsUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteContentDataTagsUsingDELETE.');
  });

  it('should handle getAllContentDataTagsUsingGET method call',()=>{
    service.getAllContentDataTagsUsingGET(1,2,['abc']);
  });

  it('should handle getContentDataTagsUsingGET method call',()=>{
    service.getContentDataTagsUsingGET(1);
    expect(() => service.getContentDataTagsUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getContentDataTagsUsingGET.');
  });

  it('should handle updateContentDataTagsUsingPUT method call',()=>{
    const mockParam:ContentDataTags ={
      contentDataId: 0,
      tagId: 0
    }
    service.updateContentDataTagsUsingPUT(mockParam);
    expect(() => service.updateContentDataTagsUsingPUT(null)).toThrowError('Required parameter contentDataTags was null or undefined when calling updateContentDataTagsUsingPUT.');
  });

});
