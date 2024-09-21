import { TestBed } from '@angular/core/testing';
import { PackageDataTagsResourceService } from "./packageDataTagsResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, PackageDataTags } from 'api-lib';

describe("PackageDataTagsResourceService", () => {
  let service: PackageDataTagsResourceService;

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
        PackageDataTagsResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(PackageDataTagsResourceService);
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

  it('should handle createPackageDataTagsUsingPOST method call',()=>{
    const mockParam:PackageDataTags={
      packageDataId: 0,
      tagId: 0
    }
    service.createPackageDataTagsUsingPOST(mockParam);
    expect(() => service.createPackageDataTagsUsingPOST(null)).toThrowError('Required parameter packageDataTags was null or undefined when calling createPackageDataTagsUsingPOST.');
  });

  it('should handle deletePackageDataTagsUsingDELETE method call',()=>{
    service.deletePackageDataTagsUsingDELETE(1);
    expect(() => service.deletePackageDataTagsUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deletePackageDataTagsUsingDELETE.');
  });

  it('should handle getAllPackageDataTagsUsingGET method call',()=>{
    service.getAllPackageDataTagsUsingGET(1,2,['abc']);
  });

  it('should handle getPackageDataTagsUsingGET method call',()=>{
    service.getPackageDataTagsUsingGET(1);
    expect(() => service.getPackageDataTagsUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getPackageDataTagsUsingGET.');
  });

  it('should handle updatePackageDataTagsUsingPUT method call',()=>{
    const mockParam:PackageDataTags={
      packageDataId: 0,
      tagId: 0
    }
    service.updatePackageDataTagsUsingPUT(mockParam);
    expect(() => service.updatePackageDataTagsUsingPUT(null)).toThrowError('Required parameter packageDataTags was null or undefined when calling updatePackageDataTagsUsingPUT.');
  });

});
