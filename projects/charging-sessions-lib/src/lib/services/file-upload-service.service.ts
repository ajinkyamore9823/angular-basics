import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UploadFileResponse {
  success : Boolean,
  jobId : string,
}

export interface ParseFileResponse {
  success : Boolean,
  fileName : string,
  data: any;
}


@Injectable({
  providedIn: 'root'
})
export class FileUploadServiceService {

  // Python Flask API hosted URL
  private endPoint = "http://3.223.245.113:4000/";
  // private endPoint = "http://localhost:5000/"
  // private endPoint = "http://localhost:3000/"


  constructor(public http: HttpClient) { 
  }
  

  getTxtFiles():Observable<any>{ // get list of available text files on EC2 instance
    return this.http.get(this.endPoint + 'getJsonFiles');
  }

  parseFile(fileName: string) : Observable<ParseFileResponse> { // uploads file name to backend 
    const inputdata = {
      'fileName': fileName
    }
    return this.http.post<ParseFileResponse>(this.endPoint + 'parseFile', inputdata);
  }


}
