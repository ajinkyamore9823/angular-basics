import { TestBed } from '@angular/core/testing';
import { BinaryFileDetailsResourceService } from "./binaryFileDetailsResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration, UploadReqDTO } from 'api-lib';

describe("BinaryFileDetailsResourceService", () => {
  let service: BinaryFileDetailsResourceService;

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
        BinaryFileDetailsResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(BinaryFileDetailsResourceService);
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

  it('should handle downloadBinaryFileUsingGET method call',()=>{
    service.downloadBinaryFileUsingGET(1);
    expect(() => service.downloadBinaryFileUsingGET(null)).toThrowError('Required parameter binaryFileId was null or undefined when calling downloadBinaryFileUsingGET.');
  });

  it('should handle createFlUpldReqUsingPOST method call',()=>{
    const mockData:UploadReqDTO = {
      blobPath: '',
      customerId: 0,
      fileSize: 0,
      fileType: 'CONTENT_FILE',
      filename: ''
    }
    service.createFlUpldReqUsingPOST(mockData);
    expect(() => service.createFlUpldReqUsingPOST(null)).toThrowError('Required parameter uploadReqDTO was null or undefined when calling createFlUpldReqUsingPOST.');
  });

  it('should handle disableBinaryFileDetailsUsingPUT method call',()=>{
    service.disableBinaryFileDetailsUsingPUT(1);
    expect(() => service.disableBinaryFileDetailsUsingPUT(null)).toThrowError('Required parameter id was null or undefined when calling disableBinaryFileDetailsUsingPUT.');
  });

  it('should handle enableBinaryFileDetailsUsingPUT method call',()=>{
    service.enableBinaryFileDetailsUsingPUT(1);
    expect(() => service.enableBinaryFileDetailsUsingPUT(null)).toThrowError('Required parameter id was null or undefined when calling enableBinaryFileDetailsUsingPUT.');
  });

  it('should handle getAllBinaryFileDetailsUsingGET method call',()=>{
    service.getAllBinaryFileDetailsUsingGET();
  });

  it('should handle getAllBinaryFileDetailsByCustomerIdUsingGET method call',()=>{
    service.getAllBinaryFileDetailsByCustomerIdUsingGET(1);
    expect(() => service.getAllBinaryFileDetailsByCustomerIdUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllBinaryFileDetailsByCustomerIdUsingGET.');
  });

});
