import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PerformanceResourceService } from './performanceResource.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { AssetListDTO } from '../model/models';
import { Configuration } from '../configuration';
import { of } from 'rxjs';

describe('PerformanceResourceService', () => {
  let service: PerformanceResourceService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;
  let configurationMock: Configuration;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'post']);
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);
    
    configurationMock = new Configuration({
      basePath: 'https://api.example.com',
      withCredentials: false
    });
    // configurationMock.defaultHeaders = new HttpHeaders();

    localStorageServiceMock.getItem.and.returnValue('encrypted_config');
    cryptoServiceMock.decryptData.and.returnValue({ maintenanceServiceBasePath: 'https://api.example.com' });

    TestBed.configureTestingModule({
      providers: [
        PerformanceResourceService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: configurationMock }
      ]
    });

    service = TestBed.inject(PerformanceResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get asset list by performance', (done) => {
    const mockResponse = { good: ['asset1', 'asset2'] };
    httpClientSpy.get.and.returnValue(of(mockResponse));

    service.getAssetListByPerformanceUsingGET('good', 'engine').subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should get performance component count', (done) => {
    const mockResponse = { engine: { good: 5, bad: 2 } };
    httpClientSpy.get.and.returnValue(of(mockResponse));

    service.getPerformanceComponentCountUsingGET().subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should get performance count', (done) => {
    const mockResponse = { good: 10, bad: 5 };
    httpClientSpy.get.and.returnValue(of(mockResponse));

    service.getPerformanceCountUsingGET().subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
    });
  });

  it('should get performance summary', (done) => {
    const assetIds: AssetListDTO = { assetIds: [1, 2] };
    const mockResponse = { 1: { performance: 'good' }, 2: { performance: 'bad' } };
    httpClientSpy.post.and.returnValue(of(mockResponse));

    service.getPerformanceSummaryUsingPOST(assetIds).subscribe({
      next: response => {
        expect(response).toEqual(mockResponse);
        done();
      },
      error: done.fail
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
