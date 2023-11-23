import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

/*
Common storage service to read and write data from local storage
*/
export class LocalStorageService {

  constructor() { }

  getItem(itemName: string): string {
    return localStorage.getItem(itemName);
  }

  setItem(itemName: string, itemValue: string) {
    localStorage.setItem(itemName, itemValue);
  }

  removeItem(itemName: string) {
    localStorage.removeItem(itemName);
  }

  clearStorage() {
    localStorage.clear();
  }
}
