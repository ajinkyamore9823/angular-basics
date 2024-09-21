import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ReferenceDataFilesControllerService } from './referenceDataFilesController.service';
import { DumpDataReqDTO, DumpDataRespDTO, PageOfFileDetailsRespDTO, ReferenceFileRequestDTO, ReferenceDataRespDTO } from '../model/models';
import { Configuration } from 'api-lib/configuration';

describe('ReferenceDataFilesControllerService', () => {
  let service: ReferenceDataFilesControllerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ReferenceDataFilesControllerService]
    });
    service = TestBed.inject(ReferenceDataFilesControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('dumpReferenceDataFileIntoDatabaseUsingPOST', () => {
    it('should send POST request and return data', () => {
      const mockReq: DumpDataReqDTO = { fileType: 'test', referenceDataType: 'test' };
      const mockResp: DumpDataRespDTO = { fileId: '1', fileType: 'test', numberOfRecords: 10, referenceDataType: 'test' };

      service.dumpReferenceDataFileIntoDatabaseUsingPOST(mockReq).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/reference-data-files/dump-data`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResp);
    });
  });

  describe('getAllDeviceFileDetailsUsingGET', () => {
    it('should send GET request with correct parameters', () => {
      const mockResp: PageOfFileDetailsRespDTO = { content: [], totalElements: 0 };

      service.getAllDeviceFileDetailsUsingGET('testDevice', 'testFile', 0, 10, ['name,asc']).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(req => req.url.startsWith(`${(service as any).basePath}/api/v1/reference-data-files/device-ref-datafile/`));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('10');
      expect(req.request.params.get('sort')).toBe('name,asc');
      req.flush(mockResp);
    });
  });

  describe('getAllFileDetailsUsingGET', () => {
    it('should send GET request with correct parameters', () => {
      const mockResp: PageOfFileDetailsRespDTO = { content: [], totalElements: 0 };

      service.getAllFileDetailsUsingGET(1, 'testFile', 0, 10, ['name,asc']).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(req => req.url.startsWith(`${(service as any).basePath}/api/v1/reference-data-files/heriarchy-ref-datafile/`));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('10');
      expect(req.request.params.get('sort')).toBe('name,asc');
      req.flush(mockResp);
    });
  });

  describe('uploadReferenceDataFileUsingPOST', () => {
    it('should send POST request and return data', () => {
      const mockReq: ReferenceFileRequestDTO = { fileType: ReferenceFileRequestDTO.FileTypeEnum.TYPE };
      const mockResp: ReferenceDataRespDTO = { fileId: '1', fileType: 'test', fileUrl: 'http://test.com', filename: 'test.txt' };

      service.uploadReferenceDataFileUsingPOST(mockReq).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/reference-data-files/save-file-details/reference-data`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResp);
    });
  });
  describe('canConsumeForm', () => {
    it('should return true if consumes contains "multipart/form-data"', () => {
      const consumes = ['multipart/form-data', 'application/json'];
      expect(service['canConsumeForm'](consumes)).toBeTruthy();
    });

    it('should return false if consumes does not contain "multipart/form-data"', () => {
      const consumes = ['application/json'];
      expect(service['canConsumeForm'](consumes)).toBeFalsy();
    });
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new ReferenceDataFilesControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comdevice-management');
  });

  it('should set configuration correctly when provided', () => {
    const testConfig: Configuration = {
      apiKeys: { test: 'key' },
      username: 'testuser',
      password: 'testpass',
      accessToken: 'testtoken',
      basePath: 'http://test.com',
      withCredentials: true,
      selectHeaderContentType: (contentTypes: string[]) => contentTypes[0],
      selectHeaderAccept: (accepts: string[]) => accepts[0],
      isJsonMime: (mime: string) => /^application\/json/.test(mime)
    };
    const testService = new ReferenceDataFilesControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
