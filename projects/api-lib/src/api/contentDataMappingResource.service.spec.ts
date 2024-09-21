import { TestBed } from '@angular/core/testing';
import { ContentDataMappingResourceService } from "./contentDataMappingResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, CreateSWPackageDTO, SWPackageDTO } from 'api-lib';

describe("ContentDataMappingResourceService", () => {
  let service: ContentDataMappingResourceService;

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
        ContentDataMappingResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(ContentDataMappingResourceService);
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

  it('should handle addContentsToPackageUsingPUT method call',()=>{
    const mockParam:SWPackageDTO ={
      contentVersionIdList: [],
      newPackageVersion: ''
    }
    service.addContentsToPackageUsingPUT(mockParam,1);
    expect(() => service.addContentsToPackageUsingPUT(null,1)).toThrowError('Required parameter addToSWPackageDTO was null or undefined when calling addContentsToPackageUsingPUT.');
    expect(() => service.addContentsToPackageUsingPUT(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling addContentsToPackageUsingPUT.');
  });

  it('should handle createSWPackageUsingPOST method call',()=>{
    const mockParam:CreateSWPackageDTO ={
      contentType: 'SOFTWARE',
      contentVersionIds: [],
      expiryOn: undefined,
      target: 'VEHICLE',
      targetType: '',
      targetTypeId: 0,
      title: ''
    }
    service.createSWPackageUsingPOST(mockParam);
    expect(() => service.createSWPackageUsingPOST(null)).toThrowError('Required parameter createSWPackageDTO was null or undefined when calling createSWPackageUsingPOST.');
  });

  it('should handle getAllContentVersionByPackageVersionIdUsingGET method call',()=>{
    service.getAllContentVersionByPackageVersionIdUsingGET(1,2,5,['abc']);
    expect(() => service.getAllContentVersionByPackageVersionIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getAllContentVersionByPackageVersionIdUsingGET.');
  });

  it('should handle removeSWComponentsFromPackageUsingPUT method call',()=>{
    const mockParam:SWPackageDTO ={
      contentVersionIdList: [],
      newPackageVersion: ''
    }
    service.removeSWComponentsFromPackageUsingPUT(1,mockParam);
    expect(() => service.removeSWComponentsFromPackageUsingPUT(null,mockParam)).toThrowError('Required parameter id was null or undefined when calling removeSWComponentsFromPackageUsingPUT.');
    expect(() => service.removeSWComponentsFromPackageUsingPUT(1,null)).toThrowError('Required parameter removeFromSWPackageDTO was null or undefined when calling removeSWComponentsFromPackageUsingPUT.');
  });

  it('should handle updateSWPackageDTO method call',()=>{
    const mockParam:SWPackageDTO ={
      contentVersionIdList: [],
      newPackageVersion: ''
    }
    service.updateSWComponentsFromPackageUsingPUT(1,mockParam);
    expect(() => service.updateSWComponentsFromPackageUsingPUT(null,mockParam)).toThrowError('Required parameter id was null or undefined when calling updateSWComponentsFromPackageUsingPUT.');
    expect(() => service.updateSWComponentsFromPackageUsingPUT(1,null)).toThrowError('Required parameter updateSWPackageDTO was null or undefined when calling updateSWComponentsFromPackageUsingPUT.');
  });

});
