
import { Injectable } from '@angular/core';

import { AccountResourceService } from 'api-lib';
import { RxStompConfig, RxStompState } from '@stomp/rx-stomp';
import { myRxStompConfig } from './my-rx-stomp.config';
import { RxStompService } from './rx-stomp.service';


@Injectable({
  providedIn: 'root'
})
export class WebSocketServiceService {

  subscriptions: { [key: string]: any } = {};
  constructor(private rxStompService: RxStompService) {
    this.rxStompService.configure(myRxStompConfig);
    this.rxStompService.connected$.subscribe((state) => {
      console.log('WebSocket Connection State:', state);
    });

    console.log('WebSocket URL:', myRxStompConfig.brokerURL);
    this.rxStompService.configure(myRxStompConfig);
    this.rxStompService.activate();
   
   
  }

  subscribeToTopic(topic: string, callback: (message: any) => void) {
    console.log('Subscribing to topic:', topic);
    const subscription = this.rxStompService.watch(topic).subscribe(
      (message) => {
        const body = JSON.parse(message.body);
        console.log('Received message from WebSocket:');
        //console.log('Destination:', message.destination);
        console.log('Body:', body);
        callback(body);
      },
      (error) => {
        console.error('Error occurred while subscribing to WebSocket topic:', error);
      },
      () => {
        console.log('WebSocket subscription completed.');
      }
    );
    this.subscriptions[topic] = subscription;
    return subscription;
  }

  unsubscribeFromTopic(topic: string) {
    console.log('Unsubscribe method called for topic:', topic);
    console.log('Subscription object:', this.subscriptions[topic]);

    this.rxStompService.connected$.subscribe((connected: RxStompState) => {
      console.log('WebSocket Connection State:', connected);
  
      if (connected === RxStompState.OPEN) {
        if (this.subscriptions[topic]) {
          this.subscriptions[topic].unsubscribe();
          delete this.subscriptions[topic];
          console.log(`Unsubscribed from topic: ${topic}`);
        } else {
          console.warn(`No active subscription found for topic: ${topic}`);
        }
      } else {
        console.warn('WebSocket connection is not open. Unable to unsubscribe.');
      }
    });
  }
}