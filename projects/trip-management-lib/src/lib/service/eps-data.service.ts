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
    return this.http.get<any>(`${this.apiUrl}/get_title`);
  }

  getTrainDatesForEDA(title: string): Observable<any> {
    const requestBody = { title };
    return this.http.post<{ [key: string]: string }>(`${this.apiUrl}/train_list`, requestBody);
  }

  getTestDatesForPrediction(title: string): Observable<any> {
    const requestBody = { title };
    return this.http.post<{ [key: string]: string }>(`${this.apiUrl}/test_list`, requestBody);
  }

  getEDAGraphsResult(selectedDate: string, plotName: string): Observable<any> {
    const jsonPath = `./output/train/${selectedDate}/${plotName}.json`;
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
  getAllFileDetails(title) {
    return this.http.post<string[]>(`${this.apiUrl}/get_file`, { title });
  }

  submitTrainingData(files, title) {
    const reqPayload = {
      file_names: files,
      title
    }
    return this.http.put(`${this.apiUrl}/train`, reqPayload, { headers: { 'Content-Type': 'application/json' } });
  }

  submitTestData(files, title) {
    const reqPayload = {
      file_names: files,
      title
    }
    return this.http.put(`${this.apiUrl}/test`, reqPayload, { headers: { 'Content-Type': 'application/json' } });
  }

  getEpsStatusData(title: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = { title: title }; // Assuming your API expects the title in this format

    return this.http.post<any>(`${this.apiUrl}/status`, body, { headers: headers });
  }

  deleteVehicleUsingDELETE(title): Observable<any> {
    const reqPayload = {
      title: title
    }
    return this.http.delete(`${this.apiUrl}/delete_title?title=${title}`);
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
