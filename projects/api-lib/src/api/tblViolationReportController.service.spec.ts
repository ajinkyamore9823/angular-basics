import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblViolationReportControllerService } from './tblViolationReportController.service';
import { ViolationReportRequestDTO, ViolationReportResponseDTO, PageOfViolationReportResponseDTO } from '../model/models';
import { Configuration } from 'api-lib/configuration';

describe('TblViolationReportControllerService', () => {
  let service: TblViolationReportControllerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblViolationReportControllerService]
    });
    service = TestBed.inject(TblViolationReportControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create violation report', () => {
    const mockRequest: ViolationReportRequestDTO = {
      reportName: 'Test Report',
      reportType: ViolationReportRequestDTO.ReportTypeEnum.DAILY,
      generatedOn: '2023-09-11'
    };
    const mockResponse: ViolationReportResponseDTO = {
      violationReportId: 1,
      reportName: 'Test Report',
      reportType: ViolationReportResponseDTO.ReportTypeEnum.DAILY,
      generatedOn: { seconds: 1631318400, nanos: 0 } // Timestamp for 2023-09-11
    };

    service.createViolationReportUsingPOST(mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/geofence/violation/report/create`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get all violation reports', () => {
    const mockResponse: PageOfViolationReportResponseDTO = {
      content: [],
      totalElements: 0,
      totalPages: 0
    };

    service.getAllViolationReportsUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/geofence/violation/report/view/all`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get violation report by id', () => {
    const mockResponse: ViolationReportResponseDTO = {
      violationReportId: 1,
      reportName: 'Test Report',
      reportType: ViolationReportResponseDTO.ReportTypeEnum.DAILY,
      generatedOn: { seconds: 1631318400, nanos: 0 } // Timestamp for 2023-09-11
    };

    service.getViolationReportsByIdUsingGET(1).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/geofence/violation/report/1/view`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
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
    const testService = new TblViolationReportControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comgeofencing');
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
    const testService = new TblViolationReportControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
