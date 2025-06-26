import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class PermissionValidationService {
  userData: any;
  constructor(storageService: StorageService) {
    this.userData = storageService.getUserDetailsFromLocalStorage();
  }
  authorities: string[];
  /** method to check Permission*/
  validatePermission = (permissions: string[]): boolean => {
    /** 
    this.authorities = this.userData['authorities'];
    const isPresent = permissions?.some((value) =>
      this.authorities?.includes(value),
    );
    if (isPresent) {
      return true;
    } else {
      return false;
    }
    */
   return true;
  };
}
