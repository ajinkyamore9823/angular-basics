import { HttpBackend, HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeocodingService {
  reverseGeocodeUrl: string = 'https://atlas.microsoft.com/search/address/reverse/json';
  private httpClientNoInterceptor: HttpClient;
  
  constructor(private http:HttpClient,private httpBackend: HttpBackend) {
    this.httpClientNoInterceptor = new HttpClient(this.httpBackend);
   }

  getLocation(latitude: number, longitude: number) {
    const params = new HttpParams() 
      .set('api-version', '1.0')
      .set('subscription-key', '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA')
      .set('query', `${latitude},${longitude}`
      );
  
    return this.httpClientNoInterceptor.get<any>(this.reverseGeocodeUrl, { params });
  }
}
