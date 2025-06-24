import { Injectable } from '@angular/core';
import { RestService } from './rest.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { AssetUrlPipeStandalone } from '../Pipe/asset-url.pipe';

@Injectable({
  providedIn: 'root',
})
export class ConfigDataService {
  private sharedDataSubject: BehaviorSubject<any>;
  sharedData$: Observable<any>;
  constructor(
    private _RestService: RestService,
    private assetUrl: AssetUrlPipeStandalone,
  ) {
    const initialData = {};
    this.sharedDataSubject = new BehaviorSubject(initialData);
    this.sharedData$ = this.sharedDataSubject.asObservable();
  }

  /**
   *
   * getTransformedUrl
   *  */
  getTransformedUrl(value: string): string {
    return this.assetUrl.transform(value);
  }

  /** method to get data*/
  getData() {
    const url = this.getTransformedUrl('/core-config.json');
    this._RestService.doGet(url)?.subscribe({
      next: (data) => {
        this.setSharedData(data);
      },
      error: () => {},
    });
  }
  /**
   *
   * setSharedData
   *  */
  setSharedData(data: any) {
    this.sharedDataSubject.next(data);
  }
}
