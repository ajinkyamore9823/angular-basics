import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { PauseCampaignRequestResourceService } from './pauseCampaignRequestResource.service';
import { PauseCampaignRequestDTO } from '../model/pauseCampaignRequestDTO';
import { BASE_PATH } from '../variables';
import { Configuration } from '../configuration';

describe('PauseCampaignRequestResourceService', () => {
  let service: PauseCampaignRequestResourceService;
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;
  const mockBasePath = 'https://test-api.com';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        PauseCampaignRequestResourceService,
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });
    service = TestBed.inject(PauseCampaignRequestResourceService);
    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(service['basePath']).toBe(`${mockBasePath}campaignmgmt`);
    expect(service.defaultHeaders).toBeDefined();
    expect(service.configuration).toBeDefined();
  });

  it('should initialize with custom configuration', () => {
    const customConfig = new Configuration({ apiKeys: { 'api_key': 'test-key' } });
    const customService = new PauseCampaignRequestResourceService(httpClient, mockBasePath, customConfig);
    expect(customService.configuration).toBe(customConfig);
  });

  describe('cancelCampaignUsingPOST', () => {
    const campaignId = 1;
    const endpoint = '/api/pause-campaign/cancel';

    it('should send a POST request with campaign_id', () => {
      service.cancelCampaignUsingPOST(campaignId).subscribe();
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      expect(req.request.method).toBe('POST');
      req.flush({});
    });

    it('should return PauseCampaignRequestDTO on success', () => {
      const mockResponse: PauseCampaignRequestDTO = { campaignId: campaignId, status: PauseCampaignRequestDTO.StatusEnum.CANCELLED };
      service.cancelCampaignUsingPOST(campaignId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush(mockResponse);
    });

    it('should handle errors', () => {
      service.cancelCampaignUsingPOST(campaignId).subscribe(
        () => fail('should have failed with the 400 error'),
        (error: any) => {
          expect(error.status).toBe(400);
          expect(error.statusText).toBe('Bad Request');
        }
      );
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush('Bad Request', { status: 400, statusText: 'Bad Request' });
    });

    it('should return HttpResponse when observe option is response', () => {
      service.cancelCampaignUsingPOST(campaignId, 'response').subscribe(response => {
        expect(response instanceof HttpResponse).toBeTruthy();
      });
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush({});
    });

    // it('should use custom headers when provided', () => {
    //   const customHeaders = new HttpHeaders().set('Custom-Header', 'Test');
    //   service.cancelCampaignUsingPOST(campaignId, 'body', false, customHeaders).subscribe();
    //   const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
    //   expect(req.request.headers.get('Custom-Header')).toBe('Test');
    //   req.flush({});
    // });
  });

  describe('pauseCampaignUsingPOST', () => {
    const campaignId = 1;
    const endpoint = '/api/pause-campaign/pause';

    it('should send a POST request with campaign_id', () => {
      service.pauseCampaignUsingPOST(campaignId).subscribe();
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      expect(req.request.method).toBe('POST');
      req.flush({});
    });

    it('should return PauseCampaignRequestDTO on success', () => {
      const mockResponse: PauseCampaignRequestDTO = { campaignId: campaignId, status: PauseCampaignRequestDTO.StatusEnum.PAUSED };
      service.pauseCampaignUsingPOST(campaignId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush(mockResponse);
    });

    it('should handle errors', () => {
      service.pauseCampaignUsingPOST(campaignId).subscribe(
        () => fail('should have failed with the 500 error'),
        (error: any) => {
          expect(error.status).toBe(500);
          expect(error.statusText).toBe('Internal Server Error');
        }
      );
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush('Internal Server Error', { status: 500, statusText: 'Internal Server Error' });
    });
  });

  describe('resumeCampaignUsingPOST', () => {
    const campaignId = 1;
    const endpoint = '/api/pause-campaign/resume';

    it('should send a POST request with campaign_id', () => {
      service.resumeCampaignUsingPOST(campaignId).subscribe();
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      expect(req.request.method).toBe('POST');
      req.flush({});
    });

    it('should return PauseCampaignRequestDTO on success', () => {
      const mockResponse: PauseCampaignRequestDTO = { campaignId: campaignId, status: PauseCampaignRequestDTO.StatusEnum.RESUME };
      service.resumeCampaignUsingPOST(campaignId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush(mockResponse);
    });

    it('should handle errors', () => {
      service.resumeCampaignUsingPOST(campaignId).subscribe(
        () => fail('should have failed with the 403 error'),
        (error: any) => {
          expect(error.status).toBe(403);
          expect(error.statusText).toBe('Forbidden');
        }
      );
      const req = httpMock.expectOne(`${service['basePath']}${endpoint}?campaign_id=${campaignId}`);
      req.flush('Forbidden', { status: 403, statusText: 'Forbidden' });
    });
  });

  it('should throw error for invalid campaignId in pauseCampaignUsingPOST', () => {
    expect(() => {
      service.pauseCampaignUsingPOST(null as any);
    }).toThrowError('Required parameter campaignId was null or undefined when calling pauseCampaignUsingPOST.');
  });
  
  it('should throw error for invalid campaignId in resumeCampaignUsingPOST', () => {
    expect(() => {
      service.resumeCampaignUsingPOST(null as any);
    }).toThrowError('Required parameter campaignId was null or undefined when calling resumeCampaignUsingPOST.');
  });

  it('should use default headers', () => {
    const campaignId = 1;
    service.defaultHeaders = new HttpHeaders().set('Default-Header', 'TestValue');
    service.cancelCampaignUsingPOST(campaignId).subscribe();
    const req = httpMock.expectOne(`${service['basePath']}/api/pause-campaign/cancel?campaign_id=${campaignId}`);
    expect(req.request.headers.get('Default-Header')).toBe('TestValue');
    req.flush({});
  });

  it('should use configuration withCredentials when set', () => {
    const campaignId = 1;
    service.configuration.withCredentials = true;
    service.cancelCampaignUsingPOST(campaignId).subscribe();
    const req = httpMock.expectOne(`${service['basePath']}/api/pause-campaign/cancel?campaign_id=${campaignId}`);
    expect(req.request.withCredentials).toBeTruthy();
    req.flush({});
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
