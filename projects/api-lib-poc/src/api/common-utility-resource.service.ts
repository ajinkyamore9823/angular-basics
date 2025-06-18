import { Inject, Injectable, Optional }                      from '@angular/core';
import { HttpClient, HttpHeaders,
         HttpResponse, HttpEvent }                           from '@angular/common/http';

import { Observable }                                        from 'rxjs';

import { BASE_PATH_POC}                     from '../variables';
import { ConfigurationPoc }                                     from '../configuration';
import { AggVehicleSignalDataBricksReqDTO } from '../model/aggVehicleSignalDataBricksReqDTO';
import { AggVehicleSignalDataBricksRespDTO } from '../model/aggVehicleSignalDataBricksRespDTO';
import { DataExportDataBricksReqDTO } from '../model/dataExportDataBricksReqDTO';


@Injectable({
  providedIn: 'root'
})
export class CommonUtilityResourceService {

    private basePath;
      public defaultHeaders = new HttpHeaders();
      public configuration = new ConfigurationPoc();
  
      constructor(protected httpClient: HttpClient, @Optional()@Inject(BASE_PATH_POC) basePath: string, @Optional() configuration: ConfigurationPoc) {
          if (basePath) {
              this.basePath = basePath + 'commonapputility';
          }
          if (configuration) {
              this.configuration = configuration;
          }
      }
  
      /**
       * @param consumes string[] mime-types
       * @return true: consumes contains 'multipart/form-data', false: otherwise
       */
      private canConsumeForm(consumes: string[]): boolean {
          const form = 'multipart/form-data';
          for (const consume of consumes) {
              if (form === consume) {
                  return true;
              }
          }
          return false;
      }
      

       /**
           * To get aggregated data of a vehicle&#39;s signal between start and end date/time and granularity.
           * This API endpoint is to get aggregated data of a vehicle&#39;s signal between start and end date/time and granularity.
           * @param aggVehicleSignalDataReqDTO aggVehicleSignalDataReqDTO
           * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
           * @param reportProgress flag to report request and response progress.
           */
          public getAggregatedSignalValuesFromDataBricksUsingPOST(aggVehicleSignalDataReqDTO: AggVehicleSignalDataBricksReqDTO, observe?: 'body', reportProgress?: boolean): Observable<AggVehicleSignalDataBricksRespDTO>;
          public getAggregatedSignalValuesFromDataBricksUsingPOST(aggVehicleSignalDataReqDTO: AggVehicleSignalDataBricksReqDTO, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<AggVehicleSignalDataBricksRespDTO>>;
          public getAggregatedSignalValuesFromDataBricksUsingPOST(aggVehicleSignalDataReqDTO: AggVehicleSignalDataBricksReqDTO, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<AggVehicleSignalDataBricksRespDTO>>;
          public getAggregatedSignalValuesFromDataBricksUsingPOST(aggVehicleSignalDataReqDTO: AggVehicleSignalDataBricksReqDTO, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {
      
              if (aggVehicleSignalDataReqDTO === null || aggVehicleSignalDataReqDTO === undefined) {
                  throw new Error('Required parameter aggVehicleSignalDataReqDTO was null or undefined when calling getAggregatedSignalValuesUsingPOST.');
              }
      
              let headers = this.defaultHeaders;
      
              // to determine the Accept header
              let httpHeaderAccepts: string[] = [
                  '*/*'
              ];
              const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
              if (httpHeaderAcceptSelected != undefined) {
                  headers = headers.set('Accept', httpHeaderAcceptSelected);
              }
      
              // to determine the Content-Type header
              const consumes: string[] = [
                  'application/json'
              ];
              const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
              if (httpContentTypeSelected != undefined) {
                  headers = headers.set('Content-Type', httpContentTypeSelected);
              }
      
              return this.httpClient.post<AggVehicleSignalDataBricksRespDTO>(`${this.basePath}/api/v3/databricks/get-signal-data`,
                  aggVehicleSignalDataReqDTO,
                  {
                      withCredentials: this.configuration.withCredentials,
                      headers: headers,
                      observe: observe,
                      reportProgress: reportProgress
                  }
              );
          }


          /**
               * To get logged data of a vehicle between start and end dates by vin number and/or list of signal names
               * This API endpoint is to get logged data of a vehicle between start and end dates by vin number and/or list of signal names
               * @param dataExportReqDTO dataExportReqDTO
               * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
               * @param reportProgress flag to report request and response progress.
               */
              public downloadAsyncDataBricksUsingPOST(dataExportReqDTO: DataExportDataBricksReqDTO, observe?: 'body', reportProgress?: boolean): Observable<{ [key: string]: string; }>;
              public downloadAsyncDataBricksUsingPOST(dataExportReqDTO: DataExportDataBricksReqDTO, observe?: 'response', reportProgress?: boolean): Observable<HttpResponse<{ [key: string]: string; }>>;
              public downloadAsyncDataBricksUsingPOST(dataExportReqDTO: DataExportDataBricksReqDTO, observe?: 'events', reportProgress?: boolean): Observable<HttpEvent<{ [key: string]: string; }>>;
              public downloadAsyncDataBricksUsingPOST(dataExportReqDTO: DataExportDataBricksReqDTO, observe: any = 'body', reportProgress: boolean = false ): Observable<any> {
          
                  if (dataExportReqDTO === null || dataExportReqDTO === undefined) {
                      throw new Error('Required parameter dataExportReqDTO was null or undefined when calling downloadAsyncUsingPOST.');
                  }
          
                  let headers = this.defaultHeaders;
          
                  // to determine the Accept header
                  let httpHeaderAccepts: string[] = [
                      '*/*'
                  ];
                  const httpHeaderAcceptSelected: string | undefined = this.configuration.selectHeaderAccept(httpHeaderAccepts);
                  if (httpHeaderAcceptSelected != undefined) {
                      headers = headers.set('Accept', httpHeaderAcceptSelected);
                  }
          
                  // to determine the Content-Type header
                  const consumes: string[] = [
                      'application/json'
                  ];
                  const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
                  if (httpContentTypeSelected != undefined) {
                      headers = headers.set('Content-Type', httpContentTypeSelected);
                  }
          
                  return this.httpClient.post<{ [key: string]: string; }>(`${this.basePath}/api/v3/databricks/data-export-request`,
                      dataExportReqDTO,
                      {
                          withCredentials: this.configuration.withCredentials,
                          headers: headers,
                          observe: observe,
                          reportProgress: reportProgress
                      }
                  );
              }
}
