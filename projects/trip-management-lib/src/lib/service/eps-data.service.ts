import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EpsDataService {

  private apiUrl = 'https://ap-eps-kamp-demo-centin.azurewebsites.net';

  constructor(private http: HttpClient) { }

  getAllVehicles(): Observable<string[]> {
    return this.http.get<any>(`${this.apiUrl}/get_vehicle_id`);
  }

  getTrainDatesForEDA(vehicle_id: string): Observable<any> {
    const requestBody = { vehicle_id };
    return this.http.post<{ [key: string]: string }>(`${this.apiUrl}/eda_list`, requestBody);
  }

  getTestDatesForPrediction(vehicle_id: string): Observable<any> {
    const requestBody = { vehicle_id };
    return this.http.post<{ [key: string]: string }>(`${this.apiUrl}/test_list`, requestBody);
  }

  getEDAGraphsResult(selectedDate: string, plotName: string): Observable<any> {
    const jsonPath = `./output/eda/${selectedDate}/${plotName}.json`;
    const requestBody = { json_path: jsonPath };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<any>(`${this.apiUrl}/get_result`, requestBody, { headers });
  }

  getPredictionGraphsResult(selectedDate: string, plotName: string): Observable<any> {
    const jsonPath = `./output/test/${selectedDate}/${plotName}.json`;
    const requestBody = { json_path: jsonPath };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<any>(`${this.apiUrl}/get_result`, requestBody, { headers });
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

  // to get all file details for - Model training tab
  getAllFileDetails(vehicle_id) {
    return this.http.post<string[]>(`${this.apiUrl}/get_file`, { vehicle_id });
  }

  submitModelTrainingData(vehicle_id, train_files, test_files, ) {
    const reqPayload = {
      vehicle_id,
      train_files,
      test_files,
    }
    return this.http.put(`${this.apiUrl}/model_initiated`, reqPayload, { headers: { 'Content-Type': 'application/json' } });
  }

  getEpsStatusData(vehicle_id: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = { vehicle_id }; // Assuming your API expects the title in this format

    return this.http.post<any>(`${this.apiUrl}/status`, body, { headers: headers });
  }

  deleteVehicleUsingDELETE(vehicle_id): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_vehicle?vehicle_id=${vehicle_id}`);
  }

  updateTitle(oldTitle: string, newTitle: string): Observable<any> {
    const payload = {
      old_title: oldTitle,
      new_title: newTitle
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.put(`${this.apiUrl}/edit_title`, JSON.stringify(payload), { headers });
  }

}
