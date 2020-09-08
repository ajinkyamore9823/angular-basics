import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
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
  webhookReconnectionTimeoutInSeconds: any;
  webhookReconnectionRetryDelayInSeconds: any;
  isConnectionClose = false;

  constructor(private localStorageService: LocalStorageService, private cryptoService: CryptoServiceService) {
    const decryptedConfig = cryptoService.decryptData(localStorageService.getItem('config'));
    this.webhookEndpoint = decryptedConfig.webhookEndpoint;
    this.webhookEvent = decryptedConfig.webhookEvent;
    this.webhookReconnectionTimeoutInSeconds = decryptedConfig.webhookReconnectionTimeoutInSeconds;
    this.webhookReconnectionRetryDelayInSeconds = decryptedConfig.webhookReconnectionRetryDelayInSeconds;
  }

  public startConnection = () => {
    this.isConnectionClose = false;

    this.hubConnection = new signalR.HubConnectionBuilder()
    .withUrl(this.webhookEndpoint)
    .configureLogging(signalR.LogLevel.Information)
    .withAutomaticReconnect({
      nextRetryDelayInMilliseconds: retryContext => {
          if (retryContext.elapsedMilliseconds < (this.webhookReconnectionTimeoutInSeconds * 1000)) {
              if (retryContext.elapsedMilliseconds === 0) {
                return 0;
              }
              // If we've been reconnecting for less than 300 seconds so far,
              // wait for 5 seconds before the next reconnect attempt.
              return this.webhookReconnectionRetryDelayInSeconds * 1000;
          } else {
              // If we've been reconnecting for more than 300 seconds so far, stop reconnecting.
              return null;
          }
      }
    })
    .build();

    this.start();
  }

  start() {
      this.hubConnection
      .start()
      .then(() => console.log('Connection started'))
      .catch(err => {
        console.log('Error while starting connection: ' + err);
        setTimeout(() => this.start(), 3000);
      });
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

    // this.hubConnection.onclose(() => {
    //   if (this.isConnectionClose === false) {
    //     this.start();
    //   }
    // });
    this.hubConnection.onreconnected(connectionId => {
      this.statusChange.next('reconnected');
    });
  }

  public stopConnection = () => {
    this.isConnectionClose = true;
    this.hubConnection.stop().then(() => {
      console.log('connection stopped');
    });
  }
}
