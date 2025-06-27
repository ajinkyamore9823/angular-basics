import { Injectable, inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { StorageService } from '../services/storage.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UnAuthorizedAccessComponent } from '../shared/un-authorized-access/un-authorized-access.component';

@Injectable({
  providedIn: 'root',
})
export class AppAccessGuard {
  userData: any;

  constructor(storageService: StorageService) {
    this.userData = storageService.getUserDetailsFromLocalStorage();
  }

  validateApplicationAccess(): boolean {
    const appAccess = this.userData['menuGroups']?.filter(
      (i: any) => i?.groupName === 'Data Logging',
    );
    const isAuthorized = appAccess[0]['menuItems']?.some(
      (i: any) => i?.menuName === 'ECU Editor',
    );

    return isAuthorized;
  }

  navTo() {
    const host = window?.location?.origin;
    const loginPath = '/#/auth/login';
    const redirectUrl = host + loginPath;
    window?.location.replace(redirectUrl);
  }

  async canActivate(): Promise<boolean> {
    const modalOptions = {
      backdropClass: 'bgModal',
      windowClass: 'modalShadow',
    };
    const isAuthorized = this.validateApplicationAccess();
    if (isAuthorized) {
      console.log('Authenticated');
      return true;
    } else {
      const modalService = new NgbModal();
      const modalRef = modalService.open(
        UnAuthorizedAccessComponent,
        modalOptions,
      );
      await modalRef.result.then(() => {
        this.navTo();
      });
      console.log('unAuthenticated');
      return false;
    }
  }
}

export const appAccessGuard: CanActivateFn = () => {
  const storageService = inject(StorageService);
  const guard = new AppAccessGuard(storageService);
  return guard.canActivate();
};
