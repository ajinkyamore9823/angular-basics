import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly STORAGE_KEY = 'authTokens';
  private readonly USER_DATA = 'userData';

  userSession: BehaviorSubject<any> = new BehaviorSubject<any>(
    this.getSessionFromLocalStorage(),
  );
  private userSession$: Observable<any> = this.userSession.asObservable();

  userDetails: BehaviorSubject<any> = new BehaviorSubject<any>(
    this.getUserDetailsFromLocalStorage(),
  );
  private userDetails$: Observable<any> = this.userDetails.asObservable();

  constructor() {}

  /** method to set user session*/
  setUserSession(userSession: any): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userSession));
    this.userSession.next(userSession);
  }

  /** method to get session*/
  getSession(): Observable<any> {
    return this.userSession$;
  }

  /**
   *
   * setUserDetails
   *  */
  setUserDetails() {
    return this.userDetails$;
  }

  /** method to clear session*/
  clearSession(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.userSession.next({});
  }

  /** method to get session from local storage*/
  getSessionFromLocalStorage(): any {
    if (
      typeof localStorage !== 'undefined' &&
      typeof localStorage?.getItem === 'function'
    ) {
      const sessionData = localStorage?.getItem(this.STORAGE_KEY);
      try {
        return sessionData ? JSON.parse(sessionData) : {};
      } catch (error) {
        return {};
      }
    } else {
      return {};
    }
  }
  /**
   *
   * getUserDetailsFromLocalStorage
   *  */
  getUserDetailsFromLocalStorage(): any {
    if (
      typeof localStorage !== 'undefined' &&
      typeof localStorage?.getItem === 'function'
    ) {
      const sessionData = localStorage?.getItem(this.USER_DATA);
      try {
        return sessionData ? JSON.parse(sessionData) : {};
      } catch (error) {
        return {};
      }
    } else {
      return {};
    }
  }
}
