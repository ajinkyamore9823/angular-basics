import { TestBed } from '@angular/core/testing';
import { PackageFileResourceService } from "./packageFileResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, PackageFile } from 'api-lib';

describe("PackageFileResourceService", () => {
  let service: PackageFileResourceService;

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
        PackageFileResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(PackageFileResourceService);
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
    const mockParam:PackageFile={
    }
    service.createPackageFileUsingPOST(mockParam);
    expect(() => service.createPackageFileUsingPOST(null)).toThrowError('Required parameter packageFile was null or undefined when calling createPackageFileUsingPOST.');
  });

  it('should handle deletePackageFileUsingDELETE method call',()=>{
    service.deletePackageFileUsingDELETE(1);
    expect(() => service.deletePackageFileUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deletePackageFileUsingDELETE.');
  });

  it('should handle getAllPackageFilesUsingGET method call',()=>{
    service.getAllPackageFilesUsingGET(1,2,['abc']);
  });

  it('should handle getPackageFileUsingGET method call',()=>{
    service.getPackageFileUsingGET(1);
    expect(() => service.getPackageFileUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getPackageFileUsingGET.');
  });

  it('should handle updatePackageFileUsingPUT method call',()=>{
    service.updatePackageFileUsingPUT({});
    expect(() => service.updatePackageFileUsingPUT(null)).toThrowError('Required parameter packageFile was null or undefined when calling updatePackageFileUsingPUT.');
  });

});
