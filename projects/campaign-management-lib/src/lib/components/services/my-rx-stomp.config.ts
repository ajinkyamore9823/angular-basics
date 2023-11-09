import { RxStompConfig } from '@stomp/rx-stomp';

export const myRxStompConfig: RxStompConfig = {
  // Which server?
 brokerURL: 'wss://cool-wheat-giraffe.rmq5.cloudamqp.com/ws',
 
  connectHeaders: {
    
    login: 'kbnruili',
    passcode: 'S1B0csPwl__D6ltCseyjJNX6nbwFPyKB',
    host:'kbnruili'
  },
 
 
  //reconnectDelay: 5000,
 // heartbeatIncoming: 9000,
 // heartbeatOutgoing: 4000,

 debug: function (str) {
//console.log(str);
      },

  
};  
