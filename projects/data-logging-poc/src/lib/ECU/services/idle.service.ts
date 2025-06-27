import { Injectable, Inject } from '@angular/core';
import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DOCUMENT } from '@angular/common';
import { SessionExpireModalComponent } from '../shared/session-expire-modal/session-expire-modal.component';
import { SessionTimeoutModalComponent } from '../shared/session-timeout-modal/session-timeout-modal.component';

const LAST_ACTIVITY_KEY = 'lastActivityTime';

@Injectable({
  providedIn: 'root',
})
export class IdleService {
  private timeoutHandle: any;
  expiryPopupFlag: boolean = false;

  constructor(
    private idle: Idle,
    private modalService: NgbModal,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  initIdleWatcher() {
    this.clearTimeoutHandler();

    this.idle.setIdle(115 * 60); // 1 hour 55 min
    this.idle.setTimeout(5 * 60); // 5 min timeout

    // this.idle.setIdle(1 * 60); // 1 minute of inactivity triggers warning
    // this.idle.setTimeout(5 * 60);
    this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

    this.idle.onIdleStart.subscribe(() => {
      this.openSessionTimeoutDialog();
      this.timeoutHandle = setTimeout(
        () => {
          this.openSessionWarningDialog();
        },
        5 * 60 * 1000,
      );
    });

    this.idle.onInterrupt.subscribe(() => {
      this.requestHasValidIdToken().then((hasValidIdToken) => {
        if (
          this.checkIfIdleForMoreThanOneHour() &&
          !hasValidIdToken &&
          !this.expiryPopupFlag
        ) {
          this.expiryPopupFlag = true;
          this.clearTimeoutHandler();
          this.openSessionTimeoutDialog();
          return;
        }
        this.updateLastActivity();
      });
    });

    this.idle.onIdleEnd.subscribe(() => {});
    this.idle.onTimeout.subscribe(() => {});
    this.idle.watch();
  }

  checkIfIdleForMoreThanOneHour() {
    const tokenStartTime = localStorage.getItem('tokenStartTime');
    const now = Date.now();
    const ONE_HOUR = 60 * 60 * 1000; // 1 hour in ms

    const tokenTime = Number(tokenStartTime);

    // If tokenTime is invalid or in the future, treat as idle (return true)
    if (isNaN(tokenTime) || tokenTime > now) return true;

    // Return true if now is more than or equal to 1 hour from tokenTime
    return now - tokenTime >= ONE_HOUR;
  }

  private requestHasValidIdToken(): Promise<boolean> {
    return new Promise((resolve) => {
      const event = new CustomEvent('shared-mfe-hasValidIdToken', {
        detail: { callback: resolve },
      });
      window.dispatchEvent(event);
    });
  }

  private updateLastActivity() {
    localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString());
  }

  private openSessionWarningDialog() {
    this.clearModals();
    this.idle.stop();

    this.modalService.open(SessionExpireModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
  }

  private openSessionTimeoutDialog() {
    if (localStorage.getItem('sessionExpired') === 'true') return;

    this.requestHasValidIdToken().then((hasValidIdToken) => {
      if (!hasValidIdToken) {
        this.clearTimeoutHandler();
        this.openSessionTimeoutDialog();
        return;
      }

      this.clearModals();
      this.idle.clearInterrupts();

      const modalRef = this.modalService.open(SessionTimeoutModalComponent, {
        backdrop: 'static',
        keyboard: false,
      });

      modalRef.result
        .then((result) => {
          if (result === 'continue') {
            this.clearTimeoutHandler();
            this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);
            this.idle.watch();
          } else if (result === 'logout') {
            this.clearTimeoutHandler();
          }
        })
        .catch(() => {});
    });
  }

  private clearModals() {
    this.modalService.dismissAll();
  }

  clearTimeoutHandler() {
    if (this.timeoutHandle) {
      clearTimeout(this.timeoutHandle);
      this.timeoutHandle = null;
    }
  }
}
