import { Injectable } from '@angular/core';
import { ChargingSessionsDataRow } from './../models/ChargingSessionsDataRow';

@Injectable({
  providedIn: 'root'
})
export class CommonserviceService {
ismenuopened:boolean=true
  constructor() { }
  getrows(){
    
  }
  selectedRowData: ChargingSessionsDataRow | null = null;
}
