import { Injectable } from '@angular/core';
import { LocalStorageService } from 'common-lib';
import { BehaviorSubject } from 'rxjs';
import { COMPONENT_STATE } from '../models/all.enum';
import { UserManagementModel } from '../models/uml.model';

@Injectable({
  providedIn: 'root'
})
export class IntercomService {
  private model: UserManagementModel = UserManagementModel.getInstance()
  private intercom: Map<string, BehaviorSubject<any>> = new Map()
  componentState: any = {}
  constructor(private localStorage: LocalStorageService) {
    this.toasterHook()
    this.retainState()
    this.setComponentState('a', COMPONENT_STATE.ENABLED)
  }

  publish(key, val) {
    this.assertMap(key);
    this.intercom.get(key).next(val)
    this.model[key] = val;
  }

  private assertMap(key) {
    if (!this.intercom.has(key)) {
      this.intercom.set(key, new BehaviorSubject(this.model[key]))
    }
  }

  setSelectedCustomer(customer) {
    this.publish('selectedCustomer', customer)
  }
  setSelectedUser(user) {
    this.publish('selectedUser', user)
  }

  setSelectedRole(role) {
    this.publish('selectedRole', role)
  }

  setSelectedModule(module) {
    this.publish('selectedModule', module)
  }

  getIntercomSubscriptionOnModelKey(key) {
    this.assertMap(key);
    return this.intercom.get(key)
  }

  private toasterHook() {
    this.getIntercomSubscriptionOnModelKey('toaster').subscribe((msg) => {
      if (msg && msg.title) {
        alert(msg.title + '\n' + msg.description)
      }
    })
  }

  setComponentState(componentSelector: string, newState: COMPONENT_STATE) {
    this.componentState[componentSelector] = newState
    this.persistState()
    this.publish(componentSelector, newState)
  }
  subscribeComponentState(componentSelector: string) {
    return this.getIntercomSubscriptionOnModelKey(componentSelector)
  }
  persistState() {
    console.log('persist state', this.componentState)
    this.localStorage.setItem('componentState', JSON.stringify(this.componentState))
  }

  retainState() {
    const cs = this.localStorage.getItem('componentState')
    if (cs) {
      this.componentState = JSON.parse(cs)
    } else {
      this.componentState = {}
    }
  }
}
