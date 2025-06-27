import {
  HttpErrorResponse,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HTTP_INTERCEPTORS,
  HttpEvent,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError, Observable, Subscription } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SessionExpireModalComponent } from '../shared/session-expire-modal/session-expire-modal.component';

@Injectable()
export class HttpRequestInterceptor implements HttpInterceptor {
  private token: string;
  private subscription: Subscription;
  constructor(
    private storageService: StorageService,
    private modalService: NgbModal,
  ) {
    this.token = this.getToken();
  }

  private getToken(): string {
    let session: any;
    this.storageService.getSession?.().subscribe((s) => (session = s));

    if (session && typeof (session as any).accessToken !== 'undefined') {
      return (session as any).accessToken;
    }
    return '';
  }

  /**
   *
   * intercept
   *  */
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    this.token = this.getToken();

    const jsonHeader = {
      Authorization: `Bearer ${this.token}`,
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Cache-Control': 'no-cache, no-store',
      Pragma: 'no-cache',
      Expires: '0',
    };
    const multipartHeader = {
      Authorization: `Bearer ${this.token}`,
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
    };
    if (req.url.includes('upload')) {
      req = req?.clone({
        setHeaders: multipartHeader,
        params: req.params.set('ts', Date.now().toString()),
      });
    } else {
      req = req?.clone({
        setHeaders: jsonHeader,
        params: req.params.set('ts', Date.now().toString()),
      });
    }

    return next?.handle(req)?.pipe(
      catchError((err: any) => {
        // Remove caught: HttpResponse
        if (err instanceof HttpErrorResponse) {
          // Handle HTTP errors
          if (err.status === 401) {
            this.modalService.open(SessionExpireModalComponent, {
              backdrop: 'static',
              keyboard: false,
            });
            // You might trigger a re-authentication flow or redirect the user here
          }
        } else {
          // Handle non-HTTP errors
        }

        // Re-throw the error to propagate it further
        return throwError(() => err);
      }),
    );
  }
}
export const httpInterceptorProviders = [
  { provide: HTTP_INTERCEPTORS, useClass: HttpRequestInterceptor, multi: true },
];
