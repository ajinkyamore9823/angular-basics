import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CryptoService } from './crypto.service';

@Injectable({
  providedIn: 'root',
})
export class CacheService {
  constructor(private cryptoService: CryptoService) {}
  // A HashMap to store the cache. The key is the page and the value is the data.
  private cache = new Map<string, string>();
  // BehaviorSubject that will contain the updated cache data.
  public cache$ = new BehaviorSubject<any[]>([]);

  // The 'set' method for storing data in the cache.
  set(key: string, data: any[]): void {
    // We check if data already exists for this key.
    if (this.cache?.has(key)) {
      // If it already exists, we delete the key to prevent overwriting the data.
      this.cache?.delete(key);
    }
    const encryptedData = this.cryptoService?.encrypt(JSON?.stringify(data));
    // If there is no data for this key, we store it in the cache and update the BehaviorSubject.
    this.cache?.set(key, encryptedData);
    this.cache$?.next(this.cache?.get(key) as any);
  }

  // The 'get' method for retrieving data from the cache.
  get(key: string): any[] {
    // We retrieve the data from the cache and update the BehaviorSubject.
    let encryptedData;
    const cipher = this.cache?.get(key);
    if (cipher !== undefined) {
      encryptedData = this.cryptoService?.decrypt(cipher as any);
      this.cache$?.next(JSON?.parse(encryptedData) as any);
      return JSON?.parse(encryptedData) as any;
    } else {
      return [];
    }
  }

  // The 'deleteById' method to delete data from the cache.
  deleteById(key: string): void {
    // We remove the data from the cache and update the BehaviorSubject.
    this.cache?.delete(key);
    this.cache$?.next([]);
  }

  /**
   *
   * The 'clearCache' method to clear data from the cache.
   *  */
  clearCache() {
    this.cache?.clear();
    this.cache$?.next(null as any);
  }
}
