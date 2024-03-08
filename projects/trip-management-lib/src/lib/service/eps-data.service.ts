import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EpsDataService {

  private apiUrl = 'https://ap-eps-kamp-demo-centin.azurewebsites.net';

  constructor(private http: HttpClient) { }

  getAllVehicles(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/get_title`);
  }

  uploadFiles(files: File[], vehicleId: string, title: string): Observable<any> {
    const formData: FormData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }
    formData.append('vehicle_id', vehicleId);
    formData.append('title', title);

    return this.http.post(`${this.apiUrl}/upload`, formData);
  }
}
