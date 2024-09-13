import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TrackingService } from './tracking.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';

describe('TrackingService', () => {
  let service: TrackingService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;
  const mockBasePath = 'http://example.com';

  beforeEach(() => {
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    const cryptoSpy = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TrackingService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: CryptoServiceService, useValue: cryptoSpy },
        { provide: Configuration, useValue: new Configuration({ basePath: mockBasePath }) },
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });

    service = TestBed.inject(TrackingService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorageServiceMock = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    cryptoServiceMock = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;

    localStorageServiceMock.getItem.and.returnValue('encrypted_config');
    cryptoServiceMock.decryptData.and.returnValue({ trackingServiceBasePath: mockBasePath });
  });

  afterEach(() => {
    httpMock.verify();
  });
});