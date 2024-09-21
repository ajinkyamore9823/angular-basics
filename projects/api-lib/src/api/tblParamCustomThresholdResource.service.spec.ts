import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblParamCustomThresholdResourceService } from './tblParamCustomThresholdResource.service';
import { TblParamCustomThreshold } from '../model/tblParamCustomThreshold';
import { BASE_PATH } from '../variables';

describe('TblParamCustomThresholdResourceService', () => {
  let service: TblParamCustomThresholdResourceService;
  let httpMock: HttpTestingController;
  const mockBasePath = 'http://example.com/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblParamCustomThresholdResourceService,
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });
    service = TestBed.inject(TblParamCustomThresholdResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a TblParamCustomThreshold', () => {
    const mockThreshold: TblParamCustomThreshold = {
      assetId: 1,
      maxThresholdLimit: 100,
      minThresholdLimit: 0
    };

    service.createTblParamCustomThresholdUsingPOST(mockThreshold).subscribe(result => {
      expect(result).toEqual(mockThreshold);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/param-custom-thresholds'));
    expect(req.request.method).toBe('POST');
    req.flush(mockThreshold);
  });

  it('should get all TblParamCustomThresholds', () => {
    const mockThresholds: TblParamCustomThreshold[] = [
      { assetId: 1, maxThresholdLimit: 100, minThresholdLimit: 0 },
      { assetId: 2, maxThresholdLimit: 200, minThresholdLimit: 50 }
    ];

    service.getAllTblParamCustomThresholdsUsingGET().subscribe(result => {
      expect(result).toEqual(mockThresholds);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/param-custom-thresholds'));
    expect(req.request.method).toBe('GET');
    req.flush(mockThresholds);
  });

  it('should get a TblParamCustomThreshold by id', () => {
    const mockThreshold: TblParamCustomThreshold = {
      assetId: 1,
      maxThresholdLimit: 100,
      minThresholdLimit: 0
    };

    service.getTblParamCustomThresholdUsingGET(1).subscribe(result => {
      expect(result).toEqual(mockThreshold);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/param-custom-thresholds/1'));
    expect(req.request.method).toBe('GET');
    req.flush(mockThreshold);
  });

  it('should update a TblParamCustomThreshold', () => {
    const mockThreshold: TblParamCustomThreshold = {
      assetId: 1,
      maxThresholdLimit: 150,
      minThresholdLimit: 25
    };

    service.updateTblParamCustomThresholdUsingPUT(mockThreshold).subscribe(result => {
      expect(result).toEqual(mockThreshold);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/param-custom-thresholds'));
    expect(req.request.method).toBe('PUT');
    req.flush(mockThreshold);
  });

  it('should delete a TblParamCustomThreshold', () => {
    service.deleteTblParamCustomThresholdUsingDELETE(1).subscribe(result => {
      expect(result).toBeNull();
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/param-custom-thresholds/1'));
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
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
});
