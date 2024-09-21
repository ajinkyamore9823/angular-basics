import { TestBed } from '@angular/core/testing';
import { PackageDataResourceService } from "./packageDataResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, CreateNewPackageUsingBinaryDTO, CreatePackageDTO, PackageCreateDTO, PkgCreateDTO, PkgUpdateDTO } from 'api-lib';
import { PackageDataUpdateReqDTO } from '../model/packageDataUpdateReqDTO';

describe("PackageDataResourceService", () => {
  let service: PackageDataResourceService;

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
        PackageDataResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(PackageDataResourceService);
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

  it('should handle createFileDownloadReqUsingPOST method call',()=>{
    const mockParam:CreateNewPackageUsingBinaryDTO={
      binaryFileDetailsName: '',
      blobPath: '',
      contentType: 'SOFTWARE',
      customerId: 0,
      deviceTypeId: 0,
      deviceTypeName: '',
      digestData: '',
      digestMethod: '',
      effectiveDate: undefined,
      estimatedTime: 0,
      packageDescription: '',
      packageName: '',
      softwareVersionName: '',
      uploadFileType: 'CONTENT_FILE'
    }
    service.createFileDownloadReqUsingPOST(mockParam);
    expect(() => service.createFileDownloadReqUsingPOST(null)).toThrowError('Required parameter createNewPackageUsingBinaryDTO was null or undefined when calling createFileDownloadReqUsingPOST.');
  });

  it('should handle createPackageDataNewUsingPOST method call',()=>{
    const mockParam:CreatePackageDTO={
      contentType: 'SOFTWARE',
      customerId: 0,
      deviceTypeId: 0,
      target: 'VEHICLE',
      targetType: '',
      title: ''
    }
    service.createPackageDataNewUsingPOST(mockParam);
    expect(() => service.createPackageDataNewUsingPOST(null)).toThrowError('Required parameter packageData was null or undefined when calling createPackageDataNewUsingPOST.');
  });


  it('should handle createPackageDataUsingPOST method call',()=>{
    const mockParam:PackageCreateDTO={
    }
    service.createPackageDataUsingPOST(mockParam);
    expect(() => service.createPackageDataUsingPOST(null)).toThrowError('Required parameter packageData was null or undefined when calling createPackageDataUsingPOST.');
  });


  it('should handle createPackageDataUsingPOST1 method call',()=>{
    const mockParam:PkgCreateDTO={
      filename: '',
      packageMethod: 'CLIENT_COMPOSED',
      version: ''
    }
    service.createPackageDataUsingPOST1(mockParam);
    expect(() => service.createPackageDataUsingPOST1(null)).toThrowError('Required parameter pkgCreateDTO was null or undefined when calling createPackageDataUsingPOST1.');
  });

  it('should handle deletePackageDataUsingDELETE method call',()=>{
    service.deletePackageDataUsingDELETE(1);
    expect(() => service.deletePackageDataUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deletePackageDataUsingDELETE.');
  });

  it('should handle getAllPackagesSummaryUsingGET method call',()=>{
    service.getAllPackagesSummaryUsingGET([1,2],'','','',1,2,['abc'],'','','');
  });

  it('should handle getAllPackagesTagsUsingGET1 method call',()=>{
    service.getAllPackagesTagsUsingGET1('');
  });   

  it('should handle getAllPackagesUsingGET method call',()=>{
    service.getAllPackagesUsingGET(1,2,['abc']);
  }); 

  it('should handle getAllPackagesWithFilterUsingGET method call',()=>{
    service.getAllPackagesWithFilterUsingGET('',1,2,['abc']);
    expect(() => service.getAllPackagesWithFilterUsingGET(null)).toThrowError('Required parameter pkgSearchDTO was null or undefined when calling getAllPackagesWithFilterUsingGET.');
  });

  it('should handle getPackageBySearchCriteriaUsingGET method call',()=>{
    service.getPackageBySearchCriteriaUsingGET('','','');
  });

  it('should handle getPackageDataByIdUsingGET method call',()=>{
    service.getPackageDataByIdUsingGET(1);
    expect(() => service.getPackageDataByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getPackageDataByIdUsingGET.');
  });

  it('should handle getPackageDataByLoggedInUserUsingPOST method call',()=>{
    service.getPackageDataByLoggedInUserUsingPOST();
  });

  it('should handle updatePackageDataStatusUsingPUT method call',()=>{
    service.updatePackageDataStatusUsingPUT(1,'');
    expect(() => service.updatePackageDataStatusUsingPUT(null,'')).toThrowError('Required parameter id was null or undefined when calling updatePackageDataStatusUsingPUT.');
    expect(() => service.updatePackageDataStatusUsingPUT(1,null)).toThrowError('Required parameter packageApprovalStatus was null or undefined when calling updatePackageDataStatusUsingPUT.');
  });

  it('should handle getPackageDataUsingGET method call',()=>{
    service.getPackageDataUsingGET(1);
    expect(() => service.getPackageDataUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getPackageDataUsingGET.');
  });

  it('should handle getTagsByPackageUsingGET1 method call',()=>{
    service.getTagsByPackageUsingGET1(1,1,2,['abc']);
    expect(() => service.getTagsByPackageUsingGET1(null)).toThrowError('Required parameter packageId was null or undefined when calling getTagsByPackageUsingGET1.');
  });

  it('should handle updatePackageDataUsingPUT method call',()=>{
    service.updatePackageDataUsingPUT({});
    expect(() => service.updatePackageDataUsingPUT(null)).toThrowError('Required parameter updatePackageDataDTO was null or undefined when calling updatePackageDataUsingPUT.');
  });

  it('should handle updateStatusForMultiplePackageDataUsingPUT method call',()=>{
    const mockParam:PackageDataUpdateReqDTO={
      packageDataIds: [],
      packageStatus: ''
    }
    service.updateStatusForMultiplePackageDataUsingPUT(mockParam);
    expect(() => service.updateStatusForMultiplePackageDataUsingPUT(null)).toThrowError('Required parameter pkgDataUpdateReqDTO was null or undefined when calling updateStatusForMultiplePackageDataUsingPUT.');
  });


  it('should handle updatePackageDataUsingPUT1 method call',()=>{
    const mockParam:PkgUpdateDTO={
      id: 0
    }
    service.updatePackageDataUsingPUT1(mockParam);
    expect(() => service.updatePackageDataUsingPUT1(null)).toThrowError('Required parameter pkgUpdateDTO was null or undefined when calling updatePackageDataUsingPUT1.');
  });


});
