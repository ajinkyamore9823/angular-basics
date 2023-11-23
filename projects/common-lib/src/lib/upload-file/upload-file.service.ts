import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UploadFileService {

  constructor(private http: HttpClient) { }


  /**
   * Uploads file
   * @param url end point at which file is to be uploaded
   * @param file file to be uploaded
   * @returns  response from API after Upload attempt
   */
  uploadFile(url, file) {
    //let headers = new HttpHeaders();
    //headers = headers.set('Content-Type', 'application/octet-stream');

    return this.http.put(url, file);
  }

}
