import { Inject, Injectable, OnInit, Optional } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import {
  catchError,
  EMPTY,
  filter,
  first,
  from,
  interval,
  map,
  Observable,
  of,
  Subscription,
  switchMap,
  take,
  throwError,
  timer,
} from "rxjs";
import { TOASTER_TYPES } from "../kpit-component/models/all.enum";
import { PopupComponent } from "../popup/popup.component";
import { LocalStorageService } from "./local-storage.service";
import { NgxSpinnerService } from "ngx-spinner";
import { HttpErrorResponse, HttpEvent } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class RefreshTokenService implements OnInit{
  private refreshTimerSubscription: Subscription | null = null;
  private refreshIntervalInMs = 59 * 60 * 1000; // 59 minutes
  isLoggingOut = false;

  constructor(
    private dialog: MatDialog,
    private localStorageService: LocalStorageService,
    @Inject('environment') private environment: any,
  ) {}

  ngOnInit() {}

  logout(error?: HttpErrorResponse): Observable<void> {
    this.localStorageService.clearStorage();
    window.location.replace(this.environment.shellAppUrl + "/#/auth/logout");
    return of(void 0); // Makes it compatible with RxJS chains
  }

  openSessionExpiredDialog(error?: HttpErrorResponse): Observable<string> {
    localStorage.setItem('sessionExpired','true');
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: "Session expired",
        description:
          "Your session has been expired, we are logging you out. Please login again.",
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.INFORMATION,
      },
      disableClose: true,
    });

    return dialogRef.afterClosed().pipe(
      switchMap((result: { ok: boolean }) => {
        if (result?.ok) {
          return of("logout"); // Triggers logout
        } else {
          return of("logout"); // 🔁 Recursive dialog
        }
      })
    );
  }

  openSessionTimeoutDialog(countdownSeconds): Observable<string> {
    const countdown$ = interval(1000).pipe(
      take(countdownSeconds + 1),
      map(elapsed => {
        const remaining = countdownSeconds - elapsed;
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        return `${mins}:${secs < 10 ? '0' + secs : secs}`; // Format as mm:ss
      })
    );
  
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: "Session Warning",
        countdown$,
        confirmButtonText: "Continue...",
        cancelButtonText: "Logout",
        progressTitle: "",
        showLoading: true,
        type: TOASTER_TYPES.CONFIRMATION,
      },
      disableClose: true,
    });

    return dialogRef.afterClosed().pipe(
      switchMap((result: { data: string }) => {
        if (result?.data === "success") {
          return of("refresh"); // Emit 'refresh' as an observable
        } else if (result?.data === "logout") {
          return of("logout"); // Emit 'logout' as an observable
        }
      })
    );
  }

  checkifIdleForMoreThanOneHour() {
    const tokenStartTime = localStorage.getItem('tokenStartTime');
    const now = Date.now();
    const ONE_HOUR = 60 * 60 * 1000; // 1 hour in ms

    const tokenTime = Number(tokenStartTime);

    // If tokenTime is invalid or in the future, treat as idle (return true)
    if (isNaN(tokenTime) || tokenTime > now) return true;

    // Return true if now is more than or equal to 1 hour from tokenTime
    return (now - tokenTime) >= ONE_HOUR;
}
}
