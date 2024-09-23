import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProtocolResourceService } from './protocolResource.service';
import { ProtocolReqDTO } from 'api-lib/model/protocolReqDTO';
import { ProtocolDTO } from 'api-lib/model/protocolDTO';
import { PageOfProtocolDTO } from 'api-lib/model/pageOfProtocolDTO';
import { ProtocolUpdateDTO } from 'api-lib/model/protocolUpdateDTO';
import { Configuration } from 'api-lib/configuration';

describe('ProtocolResourceService', () => {
  let service: ProtocolResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProtocolResourceService]
    });
    service = TestBed.inject(ProtocolResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createProtocolUsingPOST', () => {
    it('should send POST request and return data', () => {
      const mockReq: ProtocolReqDTO = { protocolName: 'Test Protocol' };
      const mockResp: ProtocolDTO = { protocolId: 1, protocolName: 'Test Protocol', active: true };

      service.createProtocolUsingPOST(mockReq).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/protocol/add`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResp);
    });
  });

  describe('deleteOtaTypeUsingDELETE1', () => {
    it('should send DELETE request', () => {
      service.deleteOtaTypeUsingDELETE1(1).subscribe();

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/protocol/delete/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('deleteVehicleProtocolByIdUsingDELETE', () => {
    it('should send DELETE request and return string', () => {
      const mockResp = 'Protocol disabled successfully';

      service.deleteVehicleProtocolByIdUsingDELETE(1).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/protocol/disable/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResp);
    });
  });

  describe('getAllVehicleProtocolUsingGET', () => {
    it('should send GET request with correct parameters', () => {
      const mockResp: PageOfProtocolDTO = { content: [], totalElements: 0 };

      service.getAllVehicleProtocolUsingGET(0, 10, ['name,asc']).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(req => req.url === `${(service as any).basePath}/api/v1/protocol/get-all`);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('10');
      expect(req.request.params.get('sort')).toBe('name,asc');
      req.flush(mockResp);
    });
  });

  describe('getVehicleProtocolByIdUsingGET', () => {
    it('should send GET request and return data', () => {
      const mockResp: ProtocolDTO = { protocolId: 1, protocolName: 'Test Protocol', active: true };

      service.getVehicleProtocolByIdUsingGET(1).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/protocol/get/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResp);
    });
  });

  describe('updateVehicleProtocolUsingPUT', () => {
    it('should send PUT request and return data', () => {
      const mockReq: ProtocolUpdateDTO = { id: 1, protocolName: 'Updated Protocol' };
      const mockResp: ProtocolDTO = { protocolId: 1, protocolName: 'Updated Protocol', active: true };

      service.updateVehicleProtocolUsingPUT(mockReq).subscribe(resp => {
        expect(resp).toEqual(mockResp);
      });

      const req = httpMock.expectOne(`${(service as any).basePath}/api/v1/protocol/update`);
      expect(req.request.method).toBe('PUT');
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
    const testService = new ProtocolResourceService(httpMock as any, testBasePath, null);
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
    const testService = new ProtocolResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
