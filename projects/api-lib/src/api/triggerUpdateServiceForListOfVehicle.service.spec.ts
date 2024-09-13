import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TriggerUpdateServiceForListOfVehicleService } from './triggerUpdateServiceForListOfVehicle.service';
import { StatusUpdateDTO } from '../model/statusUpdateDTO';
import { OTAUpdateStatusRespDTO } from '../model/oTAUpdateStatusRespDTO';
import { LocalStorageService } from 'common-lib';
import { CryptoServiceService } from 'common-lib';

describe('TriggerUpdateServiceForListOfVehicleService', () => {
  let service: TriggerUpdateServiceForListOfVehicleService;
  let httpMock: HttpTestingController;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    const cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TriggerUpdateServiceForListOfVehicleService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceMock }
      ]
    });

    service = TestBed.inject(TriggerUpdateServiceForListOfVehicleService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    cryptoServiceSpy = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;
  });

  afterEach(() => {
    httpMock.verify();
  });
});