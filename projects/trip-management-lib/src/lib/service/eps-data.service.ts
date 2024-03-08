import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EpsDataService {

  private apiUrl = 'https://ap-eps-kamp-demo-centin.azurewebsites.net';

  constructor(private http: HttpClient) {}

  getAllVehicles(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/get_title`);
  }
}
