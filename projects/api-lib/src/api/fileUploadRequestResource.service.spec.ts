import { TestBed } from '@angular/core/testing';
import { FileUploadRequestResourceService } from "./fileUploadRequestResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, CreateJobEntryDTO, FileUploadRequest, UpdateUploadReq, UploadReqDTO } from 'api-lib';

describe("FileUploadRequestResourceService", () => {
  let service: FileUploadRequestResourceService;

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
        FileUploadRequestResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(FileUploadRequestResourceService);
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

  it('should handle createBackendJobEntryForPackageProcessingUsingPOST method call',()=>{
    const mockParam: CreateJobEntryDTO = {
      deviceType: '',
      fileUploadRequestUuid: '',
      jobType: 'SW_BUNDLE_PARSER',
      version: ''
    }
    service.createBackendJobEntryForPackageProcessingUsingPOST(mockParam,1);
    expect(() => service.createBackendJobEntryForPackageProcessingUsingPOST(null,1)).toThrowError('Required parameter createJobEntryDto was null or undefined when calling createBackendJobEntryForPackageProcessingUsingPOST.');
    expect(() => service.createBackendJobEntryForPackageProcessingUsingPOST(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling createBackendJobEntryForPackageProcessingUsingPOST.');
  });

  it('should handle createBackendJobEntryUsingPOST method call',()=>{
    const mockParam:CreateJobEntryDTO = {
      deviceType: '',
      fileUploadRequestUuid: '',
      jobType: 'SW_BUNDLE_PARSER',
      version: ''
    }
    service.createBackendJobEntryUsingPOST(mockParam,1);
    expect(() => service.createBackendJobEntryUsingPOST(null,1)).toThrowError('Required parameter createJobEntryDto was null or undefined when calling createBackendJobEntryUsingPOST.');
    expect(() => service.createBackendJobEntryUsingPOST(mockParam,null)).toThrowError('Required parameter id was null or undefined when calling createBackendJobEntryUsingPOST.');
  });

  it('should handle createFileUploadRequestUsingPOST method call',()=>{
    const mockParam:FileUploadRequest = {
      createdBy: '',
      createdOn: undefined,
      expiryOn: undefined,
      filename: '',
      uploadStatus: 'CREATED',
      uuid: ''
    }
    service.createFileUploadRequestUsingPOST(mockParam);
    expect(() => service.createFileUploadRequestUsingPOST(null)).toThrowError('Required parameter fileUploadRequest was null or undefined when calling createFileUploadRequestUsingPOST.');
  });


  it('should handle createFlUpldReqUsingPOST method call',()=>{
    const mockParam:UploadReqDTO = {
      blobPath: '',
      customerId: 0,
      fileSize: 0,
      fileType: 'CONTENT_FILE',
      filename: ''
    }
    service.createFlUpldReqUsingPOST(mockParam);
    expect(() => service.createFlUpldReqUsingPOST(null)).toThrowError('Required parameter uploadReqDTO was null or undefined when calling createFlUpldReqUsingPOST.');
  });

  it('should handle getAllFileUploadRequestsUsingGET method call',()=>{
    service.getAllFileUploadRequestsUsingGET(1,2,['abc']);
  });

  it('should handle getBackendJobEntryUsingGET method call',()=>{
    service.getBackendJobEntryUsingGET(1);
    expect(() => service.getBackendJobEntryUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getBackendJobEntryUsingGET.');
  });

  it('should handle getFileUploadRequestUsingGET method call',()=>{
    service.getFileUploadRequestUsingGET('1');
    expect(() => service.getFileUploadRequestUsingGET(null)).toThrowError('Required parameter uuid was null or undefined when calling getFileUploadRequestUsingGET.');
  });

  it('should handle deleteFileUploadRequestUsingDELETE method call',()=>{
    service.deleteFileUploadRequestUsingDELETE('1');
    expect(() => service.deleteFileUploadRequestUsingDELETE(null)).toThrowError('Required parameter uuid was null or undefined when calling deleteFileUploadRequestUsingDELETE.');
  });

  it('should handle updateFileUploadRequestUsingPUT method call',()=>{
    const mockParam:FileUploadRequest ={
      createdBy: '',
      createdOn: undefined,
      expiryOn: undefined,
      filename: '',
      uploadStatus: 'CREATED',
      uuid: ''
    }
    service.updateFileUploadRequestUsingPUT( mockParam);
    expect(() => service.updateFileUploadRequestUsingPUT(null)).toThrowError('Required parameter fileUploadRequest was null or undefined when calling updateFileUploadRequestUsingPUT.');
  });

  it('should handle updateReqStatusUsingPUT method call',()=>{
    const mockParam:UpdateUploadReq ={
    }
    service.updateReqStatusUsingPUT( mockParam);
    expect(() => service.updateReqStatusUsingPUT(null)).toThrowError('Required parameter updateUploadReq was null or undefined when calling updateReqStatusUsingPUT.');
  });

  it('should handle downloadPackageUsingGET method call',()=>{
    service.downloadPackageUsingGET(1);
    expect(() => service.downloadPackageUsingGET(null)).toThrowError('Required parameter packageVersionId was null or undefined when calling downloadPackageUsingGET.');
  });

  it('should handle updateFileUploadRequestByPackageVersionIdUsingPUT method call',()=>{
    service.updateFileUploadRequestByPackageVersionIdUsingPUT(1);
    expect(() => service.updateFileUploadRequestByPackageVersionIdUsingPUT(null)).toThrowError('Required parameter packageVersionId was null or undefined when calling updateFileUploadRequestByPackageVersionIdUsingPUT.');
  });

});
