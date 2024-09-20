import { TestBed } from '@angular/core/testing'; 
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UpdateResourceService } from './updateResource.service';
import { PageOfDeviceUpdateRespDTO } from '../model/pageOfDeviceUpdateRespDTO';
import { DeviceUpdateRespDTO } from '../model/deviceUpdateRespDTO';
import { ApiAuthorityMapDTO } from '../model/apiAuthorityMapDTO';

describe('UpdateResourceService', () => {
  let service: UpdateResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UpdateResourceService]
    });
    service = TestBed.inject(UpdateResourceService);
    httpMock = TestBed.inject(HttpTestingController);  
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy(); 
  });

  describe('getAllCampaignUsingGET', () => {
    it('should get all campaigns', () => {
      const deviceId = 1;
      const mockResponse: PageOfDeviceUpdateRespDTO = {
        content: [],
        totalElements: 0
      };

      service.getAllCampaignUsingGET(deviceId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/updates/device/${deviceId}/status`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllUpdatePkgUsingGET', () => {
    it('should get update package by device update ID', () => {
      const deviceUpdateId = 'abc123';
      const mockResponse: DeviceUpdateRespDTO = {
        deviceId: 1,
        campaignId: 1,
        status: DeviceUpdateRespDTO.StatusEnum.UPDATEAVAILABLE
      };

      service.getAllUpdatePkgUsingGET(deviceUpdateId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/updates/devices/${deviceUpdateId}/check`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getApiAuthoritiesUsingGET', () => {
    it('should get API authorities', () => {
      const mockResponse: ApiAuthorityMapDTO[] = [];

      service.getApiAuthoritiesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/api-authorities`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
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
});