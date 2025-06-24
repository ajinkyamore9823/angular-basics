import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { ConfigDataService } from './config-data.service';

export enum ToastType {
  Success = 'success',
  Warning = 'warning',
  Error = 'error',
}

export enum ToastTitle {
  Success = 'toast.type.SUCCESS',
  Warning = 'toast.type.WARNING',
  Error = 'toast.type.ERROR',
  unAuth = 'toast.type.UNAUTH',
}

export interface ToastMessage {
  title: string;
  message: string;
  type: ToastType;
  icon: string;
  inputValue?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastSubject: BehaviorSubject<ToastMessage | null> =
    new BehaviorSubject<ToastMessage | null>(null);
  public toast$: Observable<ToastMessage | null> =
    this.toastSubject.asObservable();
  icons: any;
  constructor(private dataSharingService: ConfigDataService) {}
  private configDataSubscription: Subscription;

  /**
   *
   * showToast
   *  */
  showToast(
    title: string,
    message: string,
    type: ToastType = ToastType.Success,
    inputValue?: string,
  ) {
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.icons = data?.['assets_icon'];
      });

    let icon;
    switch (type) {
      case ToastType.Success:
        icon = this.icons?.success;
        break;
      case ToastType.Warning:
        icon = this.icons?.warning;
        break;
      case ToastType.Error:
        icon = this.icons?.error;
        break;
    }
    const toast: ToastMessage = { title, message, type, icon, inputValue };
    this.toastSubject.next(toast);
  }

  /**
   *
   * hideToast
   *  */
  hideToast() {
    this.toastSubject.next(null);
  }
}
