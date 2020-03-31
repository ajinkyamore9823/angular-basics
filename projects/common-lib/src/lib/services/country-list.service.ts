import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CountryListService {

  constructor(public http: HttpClient) { }

  public getCountryList(): Observable<any> {
    return this.http.get('assets/data/countries.json');
  }
}
