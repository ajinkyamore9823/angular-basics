import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  public data: any;
  private hubConnection: signalR.HubConnection;
  public statusChange: Subject<string> = new Subject<string>();

  public startConnection = () => {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://otalab.azurewebsites.net/hubs/gridevents')
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('Connection started'))
      .catch(err => console.log('Error while starting connection: ' + err))
  }

  public addTransferChartDataListener = () => {
    this.hubConnection.on('gridupdate', (id, eventType, subject, eventTime, data) => {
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
