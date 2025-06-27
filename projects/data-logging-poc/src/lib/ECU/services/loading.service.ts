import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingState = new BehaviorSubject<boolean>(false);
  loadingState$ = this.loadingState.asObservable();
  constructor() { }

   /** method to set loader*/
  public setLoading(state:boolean): void {
    this.loadingState.next(state);    
  }
}
