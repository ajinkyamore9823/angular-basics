import { Injectable } from '@angular/core';
import { HttpBackend, HttpClient, HttpRequest } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RestService {
  constructor(
    private http: HttpClient,
    private httpBypass: HttpBackend,
  ) {}
  // GET method
  doGet(url: string): Observable<any> {
    return this.http.get(url).pipe(shareReplay(1));
  }

  /** delete method*/
  doDelete(url: string): Observable<any> {
    return this.http.delete(url);
  }

  /** post method*/
  doPost(url: string, body: any): Observable<any> {
    return this.http.post(url, body);
  }

  /** update method*/
  doUpdate(url: string, body?: any): Observable<any> {
    return this.http.put(url, body);
  }

  // POST method
  doPostBackend(url: string, body: any): Observable<any> {
    return this.httpBypass.handle(new HttpRequest('POST', url, body));
  }
}
