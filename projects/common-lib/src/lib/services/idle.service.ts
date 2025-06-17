import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Idle, DEFAULT_INTERRUPTSOURCES } from "@ng-idle/core";
import { RefreshTokenService } from "./refresh-token.service";
import { EMPTY, switchMap } from "rxjs";

const LAST_ACTIVITY_KEY = "lastActivityTime";

@Injectable({
  providedIn: "root",
})
export class IdleService {

  private timeoutHandle: any;
  expiryPopupFlag:boolean = false;
  constructor(
    private idle: Idle,
    private dialog: MatDialog,
    private refreshTokenService: RefreshTokenService,
  ) {}

  initIdleWatcher() {
    this.idle.setIdle(115 * 60); // 1 hour 55 min
    this.idle.setTimeout(5 * 60); // 5 min timeout period

    // this.idle.setIdle(1 * 60);       // 1 minute of inactivity triggers warning
    // this.idle.setTimeout(2 * 60); 
    this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

    this.idle.onIdleStart.subscribe(() => {
      this.openSessionWarningDialog();
      this.timeoutHandle = setTimeout(() => {
        this.openSessionTimeoutDialog();
      }
      , 5*60*1000); 
    });

    // ✅ When user performs any interrupt action
    this.idle.onInterrupt.subscribe(() => {
    this.requestHasValidIdToken().then((hasValidIdToken) => {
      if (
        this.refreshTokenService.checkifIdleForMoreThanOneHour() &&
        !hasValidIdToken &&
        !this.expiryPopupFlag
      ) {
        this.expiryPopupFlag = true;
        this.clearTimoutHandler();
        this.openSessionTimeoutDialog();
        return;
      }
      this.updateLastActivity();
    });
   });


    this.idle.onIdleEnd.subscribe(() => {});

    this.idle.onTimeout.subscribe(() => {
      // this.openSessionTimeoutDialog();
    });
    this.idle.watch();
  }

  private updateLastActivity() {
    localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString());
  }

  private openSessionWarningDialog() {
    if(localStorage.getItem('sessionExpired') == 'true') {
      return;
    }
    this.requestHasValidIdToken().then((hasValidIdToken) => {
    if(!hasValidIdToken){
      this.clearTimoutHandler();
      this.openSessionTimeoutDialog();
      return;
    }

    // Open warning dialog "Do you want to continue?"
    this.closeDialogs();
    this.idle.clearInterrupts();

    const countdownSeconds = this.idle.getTimeout()-1;

    console.log("Warning: Are you still there?");
    this.refreshTokenService.openSessionTimeoutDialog(countdownSeconds).pipe(
      switchMap((result) => {
        if (result === "refresh") {
          this.clearTimoutHandler();
          this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);
          this.idle.watch();
          return EMPTY;
        } else if (result === "logout") {
          this.clearTimoutHandler();
          return this.refreshTokenService.logout();
        }
        return EMPTY; // Return an empty observable if nothing matches
      })
    ).subscribe();
  })
  }

  private openSessionTimeoutDialog() {
    // Open timeout dialog "Session expired"
    this.closeDialogs();
    console.log("Timeout: Session expired.");
    this.idle.stop();
    this.refreshTokenService
      .openSessionExpiredDialog()
      .pipe(
        switchMap((result) => {
          if (result === "logout") {
            this.clearTimoutHandler();
            return this.refreshTokenService.logout(); // Should return Observable<void>
          } else {
            return EMPTY;
          }
        })
      )
      .subscribe();
  }

  private closeDialogs() {
    this.dialog.closeAll();
  }

  clearTimoutHandler(){
    // Clear the timeout if it hasn't been cleared already
    if (this.timeoutHandle) {
      clearTimeout(this.timeoutHandle);
      this.timeoutHandle = null;
    }
    }


  private requestHasValidIdToken(): Promise<boolean> {
  return new Promise((resolve) => {
    const event = new CustomEvent('shared-mfe-hasValidIdToken', {
      detail: { callback: resolve }
    });
    window.dispatchEvent(event);
  });
}
}
