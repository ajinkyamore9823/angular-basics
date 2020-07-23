import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { Subject } from 'rxjs';
import { CryptoServiceService } from './crypto-service.service';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  public data: any;
  private hubConnection: signalR.HubConnection;
  public statusChange: Subject<string> = new Subject<string>();
  public webhookEndpoint: any;
  webhookEvent: any;

  constructor(private localStorageService: LocalStorageService, private cryptoService: CryptoServiceService) {
    this.webhookEndpoint = cryptoService.decryptData(localStorageService.getItem('config')).webhookEndpoint;
    this.webhookEvent = cryptoService.decryptData(localStorageService.getItem('config')).webhookEvent;


  }

  public startConnection = () => {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.webhookEndpoint)
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('Connection started'))
      .catch(err => console.log('Error while starting connection: ' + err))
  }

  public addTransferChartDataListener = () => {
    this.hubConnection.on(this.webhookEvent, (id, eventType, subject, eventTime, data) => {
      if (eventType === 'VehicleUpdateStatus') {
        data = JSON.parse(data);
        this.data = data.data;
        this.statusChange.next('change');
        console.log('data', data);
        console.log('data.data', data.data);
        console.log('eventType', eventType);
      }
    });
  }

  public stopConnection = () => {
    this.hubConnection.stop().then(() => {
      console.log('connection stopped');
    });
  }
}
