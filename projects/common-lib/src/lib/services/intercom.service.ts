import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { BehaviorSubject } from 'rxjs';
import { COMPONENT_STATE, TOASTER_TYPES } from '../models/all.enum';
import { MatDialog } from '@angular/material/dialog';
import { PopupComponent } from '../popup/popup.component';


@Injectable({
  providedIn: 'root'
})
export class IntercomService {
  model = {};
  private intercom: Map<string, BehaviorSubject<any>> = new Map();
  componentState: any = {};
  singleDialoagRef = null;
  constructor(private localStorage: LocalStorageService, private dialog: MatDialog) {
    this.toasterHook();
    this.retainState();
  }
  updateModelState(model) {
    this.model = { ...model, ...this.model };
  }

  resetModelState() {
    this.model = {};
  }
  publish(key, val) {
    this.assertMap(key);
    if (btoa(JSON.stringify(val)) !== btoa(JSON.stringify(this.model[key]))) {

      this.intercom.get(key).next(val);
      this.model[key] = val;
    } else {
      console.warn("No change in", key)
    }
  }

  private assertMap(key) {
    if (!this.intercom.has(key)) {
      this.intercom.set(key, new BehaviorSubject(this.model[key]));
    }
  }

  setSelectedCustomer(customer) {
    this.publish('selectedCustomer', customer);
  }
  setSelectedUser(user) {
    this.publish('selectedUser', user);
  }

  setSelectedRole(role) {
    this.publish('selectedRole', role);
  }

  setSelectedModule(module) {
    this.publish('selectedModule', module);
  }

  getISub(key) {
    this.assertMap(key);
    return this.intercom.get(key);
  }

  private toasterHook() {
    this.getISub('toaster').subscribe((msg) => {
      if (msg && msg.title) {
        // alert(msg.title + '\n' + msg.description)
        if (this.singleDialoagRef) {
          // if (this.singleDialoagRef.componentInstance.data.type === TOASTER_TYPES.LOADING) {
          //   this.singleDialoagRef.componentInstance.data = msg
          // } else {
          this.singleDialoagRef.close();

          //   this.singleDialoagRef = this.dialog.open(PopupComponent, {
          //     data: msg
          //   });
          // }

        }

        this.singleDialoagRef = this.dialog.open(PopupComponent, {
          data: msg
        });


      }
    });
  }

  setComponentState(componentSelector: string, newState: COMPONENT_STATE) {
    this.componentState[componentSelector] = newState;
    this.persistState();
    this.publish(componentSelector, newState);
  }
  subscribeComponentState(componentSelector: string) {
    return this.getISub(componentSelector);
  }
  persistState() {
    console.log('persist state', this.componentState);
    this.localStorage.setItem('componentState', JSON.stringify(this.componentState));
  }

  retainState() {
    const cs = this.localStorage.getItem('componentState');
    if (cs) {
      this.componentState = JSON.parse(cs);
    } else {
      this.componentState = {};
    }
  }

  getIntercomSubscriptionOnModelKey(s: string) {
    return this.intercom.get(s);
  }

}
