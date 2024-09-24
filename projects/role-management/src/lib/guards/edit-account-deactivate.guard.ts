import { HostListener, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { UnitScreenComponent } from '../screens/unit-screen/unit-screen.component';
import { MatDialog } from '@angular/material/dialog';
import { PopupComponent, TOASTER_TYPES } from 'common-lib';

@Injectable({
  providedIn: 'root'
})
export class EditAccountDeactivateGuard implements CanDeactivate<UnitScreenComponent> {

  constructor(private dialog: MatDialog) { }

  canDeactivate(
    component: UnitScreenComponent,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean> | boolean {
    if (!component.managePageLeaveForAccount()) {
      const restoreConfirmPopup = this.dialog.open(PopupComponent, {
        data: {
          title: 'COMMON.PAGE_LEAVE_TITLE',
          description: 'COMMON.PAGE_LEAVE_DESCRIPTION',
          confirmationMsg: 'COMMON.PAGE_LEAVE_CONFIRMATION',
          confirmButtonText: 'COMMON.CONFIRM',
          type: TOASTER_TYPES.PAGE_LEAVE_CONFIRMATION
        }
      });

      return restoreConfirmPopup.afterClosed();
    }

    return true;

  }

}
