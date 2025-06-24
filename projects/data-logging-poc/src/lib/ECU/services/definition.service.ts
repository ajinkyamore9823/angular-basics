import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiConstants } from '../constants/api-constants';
import { RestService } from './rest.service';

@Injectable({
  providedIn: 'root',
})
export class DefinitionService {
  private definitionsData: BehaviorSubject<any[]> = new BehaviorSubject<any[]>(
    [],
  );
  public definitions$: Observable<any[]> = this.definitionsData.asObservable();
  private modelIdData: BehaviorSubject<string> = new BehaviorSubject<string>(
    '',
  );
  private modelId$: Observable<string> = this.modelIdData.asObservable();

  private editCDefinitionsData: BehaviorSubject<any> = new BehaviorSubject<any>(
    {},
  );
  private editDefinition$: Observable<any> =
    this.editCDefinitionsData.asObservable();

  constructor(private restService: RestService) {}

  /** method to save config definition*/
  public saveDefinitions(data: Array<any>) {
    this.definitionsData?.next(data);
  }

  /** method to get config definition*/
  getDefinitions(): Observable<any[]> {
    return this.definitions$;
  }

  /** method to get Id*/
  getId() {
    return this.modelId$;
  }

  /** method to set Id*/
  setId(id: string) {
    this.modelIdData.next(id);
  }

  /** method to edit config definition*/
  setEditDefinition(data: any) {
    this.editCDefinitionsData.next(data);
  }

  /** method to get edited config definition*/
  getEditDefinitions() {
    return this.editDefinition$;
  }

  /** method to get config definition*/
  getDefinition(modelId: string): Observable<any> {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.definition +
      `/${modelId}`;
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
