import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { RulStatisticsResourceService } from './rulStatisticsResource.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { AssetListDTO } from '../model/assetListDTO';
import { Configuration } from '../configuration';

describe('RulStatisticsResourceService', () => {
  let service: RulStatisticsResourceService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;
  
  const mockConfig = {
    maintenanceServiceBasePath: 'http://mock-base-path'
  };

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['post']);
    localStorageServiceSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceSpy = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    localStorageServiceSpy.getItem.and.returnValue('encrypted_config');
    cryptoServiceSpy.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      providers: [
        RulStatisticsResourceService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: LocalStorageService, useValue: localStorageServiceSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceSpy },
        { provide: Configuration, useValue: new Configuration() }
      ]
    });

    service = TestBed.inject(RulStatisticsResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
    expect(localStorageServiceSpy.getItem).toHaveBeenCalledWith('config');
    expect(cryptoServiceSpy.decryptData).toHaveBeenCalledWith('encrypted_config');
    expect(service['basePath']).toBe(mockConfig.maintenanceServiceBasePath);
  });

  it('should use default base path if config is not available', () => {
    localStorageServiceSpy.getItem.and.returnValue(null);
    service = TestBed.inject(RulStatisticsResourceService);
    expect(service['basePath']).toBe('http://mock-base-path');
  });

  describe('getHealthStatisticsUsingPOST', () => {
    const mockAssetIds: AssetListDTO = { assetIds: [1, 2, 3] };

    it('should return health statistics on success', (done) => {
      const mockResponse = { data: 'mock health statistics' };
      httpClientSpy.post.and.returnValue(of(mockResponse));

      service.getHealthStatisticsUsingPOST(mockAssetIds).subscribe(
        response => {
          expect(response).toEqual(mockResponse);
          done();
        },
        done.fail
      );

      expect(httpClientSpy.post.calls.count()).toBe(1);
      expect(httpClientSpy.post.calls.first().args[0]).toBe(`${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/asset/health/statistics`);
      expect(httpClientSpy.post.calls.first().args[1]).toEqual(mockAssetIds);
    });

    it('should handle HTTP errors', (done) => {
      const errorResponse = new HttpErrorResponse({
        error: 'test 404 error',
        status: 404,
        statusText: 'Not Found'
      });
      httpClientSpy.post.and.returnValue(throwError(errorResponse));

      service.getHealthStatisticsUsingPOST(mockAssetIds).subscribe(
        () => done.fail('expected an error, not success'),
        error => {
          expect(error.status).toBe(404);
          expect(error.statusText).toBe('Not Found');
          done();
        }
      );
    });

    it('should throw error if assetIds is null or undefined', () => {
      expect(() => service.getHealthStatisticsUsingPOST(null)).toThrowError('Required parameter assetIds was null or undefined when calling getHealthStatisticsUsingPOST.');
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
