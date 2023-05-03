import { TestBed } from '@angular/core/testing';
import { CryptoServiceService } from './crypto-service.service';

describe('CryptoServiceService', () => {
  let service: CryptoServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CryptoServiceService] });
    service = TestBed.get(CryptoServiceService);
  });

  it('can load instance', () => {
    expect(service).toBeTruthy();
  });

  it(`encryptSecretKey has default value`, () => {
    expect(service.encryptSecretKey).toEqual(
      `20dd144bd8deccc91681baa63155e9f1743bedfbb8a0307fc1b65e8e6f311b57`
    );
  });

  it('encryptData', () => {
    spyOn(service, 'encryptData').and.callThrough();
    service.encryptData('');
    expect(service.encryptData).toHaveBeenCalled();
  });

  it('decryptData', () => {
    spyOn(service, 'decryptData').and.callThrough();
    service.decryptData('');
    expect(service.decryptData).toHaveBeenCalled();
  });
});
