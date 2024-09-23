import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { ResetFaultResourceService } from './resetFaultResource.service';
import { ResetActionDto, ResetResponseDto } from '../model/models';
import { Configuration } from 'api-lib/configuration';
import { HttpTestingController } from '@angular/common/http/testing';

describe('ResetFaultResourceService', () => {
  let service: ResetFaultResourceService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'put']);

    TestBed.configureTestingModule({
      providers: [
        ResetFaultResourceService,
        { provide: HttpClient, useValue: httpClientSpy }
      ]
    });

    service = TestBed.inject(ResetFaultResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTblActionUsingGET', () => {
    it('should return reset response', (done) => {
      const mockId = 1;
      const mockResponse: ResetResponseDto = {
        actionId: 1,
        message: 'Success',
        status: 'COMPLETED'
      };

      httpClientSpy.get.and.returnValue(of(mockResponse));

      service.getTblActionUsingGET(mockId).subscribe(
        response => {
          expect(response).toEqual(mockResponse);
          done();
        },
        done.fail
      );

      expect(httpClientSpy.get.calls.count()).toBe(1);
    });
  });

  describe('resetFaultsByLevelUsingPUT', () => {
    it('should reset faults by level', (done) => {
      const mockList = [1, 2, 3];
      const mockResetLevel = 'ASSET';
      const mockResponse: ResetResponseDto = {
        actionId: 1,
        message: 'Faults reset successfully',
        status: 'COMPLETED'
      };

      httpClientSpy.put.and.returnValue(of(mockResponse));

      service.resetFaultsByLevelUsingPUT(mockList, mockResetLevel).subscribe(
        response => {
          expect(response).toEqual(mockResponse);
          done();
        },
        done.fail
      );

      expect(httpClientSpy.put.calls.count()).toBe(1);
    });
  });

  describe('resetFaultsUsingPUT', () => {
    it('should reset faults', (done) => {
      const mockResetActionDto: ResetActionDto[] = [
        { asset: 'Asset1', faultCodeList: ['FC001', 'FC002', 'FC003'] }
      ];
      const mockResponse: ResetResponseDto = {
        actionId: 1,
        message: 'Faults reset successfully',
        status: 'COMPLETED'
      };

      httpClientSpy.put.and.returnValue(of(mockResponse));

      service.resetFaultsUsingPUT(mockResetActionDto).subscribe(
        response => {
          expect(response).toEqual(mockResponse);
          done();
        },
        done.fail
      );

      expect(httpClientSpy.put.calls.count()).toBe(1);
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
    const testService = new ResetFaultResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comhealthmonitoring-management');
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
    const testService = new ResetFaultResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
