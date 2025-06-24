import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { RestService } from './rest.service';
import { ApiConstants } from '../constants/api-constants';

@Injectable({
  providedIn: 'root',
})
export class ConfigurationService {
  private vehicleTypeData: BehaviorSubject<any[]> = new BehaviorSubject<any[]>(
    [],
  );
  private vehicleTypes$: Observable<any[]> =
    this.vehicleTypeData.asObservable();

  private configurationsData: BehaviorSubject<any[]> = new BehaviorSubject<
    any[]
  >([]);
  public configurations$: Observable<any[]> =
    this.configurationsData.asObservable();

  private modelIdData: BehaviorSubject<string> = new BehaviorSubject<string>(
    '',
  );
  private modelId$: Observable<string> = this.modelIdData.asObservable();

  private editConfigData: BehaviorSubject<any> = new BehaviorSubject<any>({});
  private editConfig$: Observable<any> = this.editConfigData.asObservable();

  constructor(private restService: RestService) {}

  /** method to save vehicle type*/
  public saveVehicleTypes(data: Array<any>) {
    this.vehicleTypeData?.next(data);
  }

  /** method to get vehicle type*/
  getVehicleTypes(): Observable<any[]> {
    return this.vehicleTypes$;
  }

  /** method to save config*/
  public saveConfig(data: Array<any>) {
    this.configurationsData?.next(data);
  }

  /** method to get config*/
  getConfigurations(): Observable<any[]> {
    return this.configurations$;
  }

  /** method to get Id*/
  getId() {
    return this.modelId$;
  }
  /** method to set Id*/
  setId(id: string) {
    this.modelIdData.next(id);
  }

  /** method to edit config*/
  setConfig(data: any) {
    this.editConfigData.next(data);
  }
  /** method to get edited config*/
  getConfig() {
    return this.editConfig$;
  }

  /** method to get config definition*/
  getConfigDef(modelId: string): Observable<any> {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.configuration +
      '/${modelId}' +
      `?modelId=${modelId}`;
    return new Observable((observer) => {
      this.restService.doGet(url).subscribe({
        next: (response) => {
          observer.next(response);
          observer.complete();
        },
        error: (e) => {
          observer.error(e);
        },
      });
    });
  }
}
