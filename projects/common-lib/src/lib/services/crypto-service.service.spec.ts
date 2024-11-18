import { TestBed } from '@angular/core/testing';
import { CryptoServiceService } from './crypto-service.service';
import * as CryptoJS from 'crypto-js';

describe('CryptoServiceService', () => {
  let service: CryptoServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CryptoServiceService]
    });

    service = TestBed.inject(CryptoServiceService);
  });

  it('should encrypt and decrypt data correctly', () => {
    const testData = { id: 1, name: 'John Doe' };
    const encryptedData = service.encryptData(testData);
    const decryptedData = service.decryptData(encryptedData);

    expect(encryptedData).toBeDefined();
    expect(decryptedData).toEqual(testData);
  });

  // it('should return the original data if decryption fails', () => {
  //   const invalidData = 'undefined';
  //   const decryptedData = service.decryptData(invalidData);

  //   expect(decryptedData).toEqual('invalid_encrypted_data');
  // });

  
});
