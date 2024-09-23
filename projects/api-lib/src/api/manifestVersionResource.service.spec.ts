import { TestBed } from '@angular/core/testing';
import { ManifestVersionResourceService } from "./manifestVersionResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, CrManifestVersionDTO } from 'api-lib';

describe("ManifestVersionResourceService", () => {
  let service: ManifestVersionResourceService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });

    TestBed.configureTestingModule({
      providers : [
        ManifestVersionResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(ManifestVersionResourceService);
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

  it('should handle createManifestTemplateUsingPOST method call',()=>{
    service.createManifestTemplateUsingPOST({});
    expect(() => service.createManifestTemplateUsingPOST(null)).toThrowError('Required parameter manifestTemplateCreateDTO was null or undefined when calling createManifestTemplateUsingPOST.');
  });

  it('should handle createManifestVersionUsingPOST method call',()=>{
    const mockParam:CrManifestVersionDTO={
      activationTime: undefined,
      expiryOn: undefined,
      manifestTemplateId: 0,
      version: ''
    }
    service.createManifestVersionUsingPOST(mockParam);
    expect(() => service.createManifestVersionUsingPOST(null)).toThrowError('Required parameter crManifestVersionDTO was null or undefined when calling createManifestVersionUsingPOST.');
  });

  it('should handle getAllContentVersionByManifestVersionIdUsingGET method call',()=>{
    service.getAllContentVersionByManifestVersionIdUsingGET(1,1,2,['abc']);
    expect(() => service.getAllContentVersionByManifestVersionIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getAllContentVersionByManifestVersionIdUsingGET.');
  });

  it('should handle getAllManifestTemplatesUsingGET method call',()=>{
    service.getAllManifestTemplatesUsingGET(1,2,['abc']);
  });

  it('should handle getAllPackagesInManifestUsingGET method call',()=>{
    service.getAllPackagesInManifestUsingGET(1);
    expect(() => service.getAllPackagesInManifestUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getAllPackagesInManifestUsingGET.');
  });

  it('should handle getContentVersionBySearchCriteriaUsingGET1 method call',()=>{
    service.getContentVersionBySearchCriteriaUsingGET1('aca','asdc');
    expect(() => service.getContentVersionBySearchCriteriaUsingGET1(null)).toThrowError('Required parameter targetType was null or undefined when calling getContentVersionBySearchCriteriaUsingGET1.');
  });

  it('should handle getManifestDetailsByFilterUsingPOST method call',()=>{
    service.getManifestDetailsByFilterUsingPOST({},1,2,['abc']);
    expect(() => service.getManifestDetailsByFilterUsingPOST(null)).toThrowError('Required parameter filter was null or undefined when calling getManifestDetailsByFilterUsingPOST.');
  });

  it('should handle getManifestDetailsByIdUsingGET method call',()=>{
    service.getManifestDetailsByIdUsingGET(1);
    expect(() => service.getManifestDetailsByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getManifestDetailsByIdUsingGET.');
  });

  it('should handle getManifestDetailsBySearchCriteriaUsingPOST method call',()=>{
    service.getManifestDetailsBySearchCriteriaUsingPOST('','','');
    expect(() => service.getManifestDetailsBySearchCriteriaUsingPOST(null)).toThrowError('Required parameter targetType was null or undefined when calling getManifestDetailsBySearchCriteriaUsingPOST.');
  });

  it('should handle getManifestVersionsForManifestUsingGET method call',()=>{
    service.getManifestVersionsForManifestUsingGET(1,1,2,['abc']);
    expect(() => service.getManifestVersionsForManifestUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getManifestVersionsForManifestUsingGET.');
  });

});
