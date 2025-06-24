
// The RxStompService class is extending the RxStomp class. 
// This means that RxStompService inherits all the functionalities and
// methods provided by the base RxStomp class.

import { Injectable } from '@angular/core';
import { RxStomp } from '@stomp/rx-stomp';

@Injectable({
  providedIn: 'root',
})
export class RxStompService extends RxStomp {
  constructor() {
    super();
  }
  
}

