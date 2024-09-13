import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TriggerUpdateServiceForVehicleService } from './triggerUpdateServiceForVehicle.service';
import { StatusUpdateDTO } from '../model/statusUpdateDTO';
import { OTAUpdateStatusRespDTO } from '../model/oTAUpdateStatusRespDTO';
import { LocalStorageService } from 'common-lib';
import { CryptoServiceService } from 'common-lib';

describe('TriggerUpdateServiceForVehicleService', () => {
  let service: TriggerUpdateServiceForVehicleService;
  let httpMock: HttpTestingController;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    const cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TriggerUpdateServiceForVehicleService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceMock }
      ]
    });

    service = TestBed.inject(TriggerUpdateServiceForVehicleService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    cryptoServiceSpy = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;
  });

  afterEach(() => {
    httpMock.verify();
  });
});