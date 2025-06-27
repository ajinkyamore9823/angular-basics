import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Subscription } from 'rxjs';
import * as CryptoJS from 'crypto-js';
@Injectable({
  providedIn: 'root',
})
export class CryptoService {
  key: string;
  private subscription: Subscription;

  constructor(private storageService: StorageService) {
    this.subscription = this.storageService?.setUserDetails()?.subscribe({
      next: (data: any) => {
        this.key = CryptoJS.SHA256(data.email)
          .toString(CryptoJS.enc.Hex)
          .substr(0, 32);
      },
    });
  }

  /**
   *
   * encrypt
   *  */
  encrypt(data: string) {
    const _key = CryptoJS.enc.Utf8.parse(this.key);

    return CryptoJS.AES.encrypt(data, _key, {
      keySize: 16,
      iv: _key,
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    }).toString();
  }
  /**
   *
   * decrypt
   *  */
  decrypt(cipher: string) {
    const _key = CryptoJS.enc.Utf8.parse(this.key);

    const decryptedData = CryptoJS.AES.decrypt(cipher.toString(), _key, {
      keySize: 16,
      iv: _key,
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });
    return decryptedData.toString(CryptoJS.enc.Utf8);
  }

  generateFileHash(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event: any) => {
        const wordArray = CryptoJS.lib.WordArray.create(event.target.result);
        const hash = CryptoJS.MD5(wordArray);
        const base64Hash = CryptoJS.enc.Base64.stringify(hash);
        resolve(base64Hash);
      };
      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsArrayBuffer(file);
    });
  }
}
