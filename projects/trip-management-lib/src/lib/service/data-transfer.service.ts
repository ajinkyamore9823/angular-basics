import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataTransferService {

  submitClick = new Subject<boolean>();
  onSubmitClick:Observable<any> = this.submitClick.asObservable();

  resetClick = new Subject<boolean>();
  onResetClick:Observable<any> = this.resetClick.asObservable();


  setSubmitClick(){
    this.submitClick.next(true);
  }

  setResetClick(){
    this.resetClick.next(true);
  }


  constructor() { }
}
