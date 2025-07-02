import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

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

  /**
   *
   * showToast
   *  */
  showToast(
    title: string,
    message: string,
    type: ToastType = ToastType.Success,
    inputValue?: string
  ) {
    let icon;
    switch (type) {
      case ToastType.Success:
        icon = "img/success.svg";
        break;
      case ToastType.Warning:
        icon = "img/warning.svg";
        break;
      case ToastType.Error:
        icon = "img/error.svg";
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
