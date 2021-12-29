import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserManagementModel } from '../models/uml.model';

@Injectable({
  providedIn: 'root'
})
export class IntercomService {
  private model: UserManagementModel = UserManagementModel.getInstance()
  private intercom: Map<string, BehaviorSubject<any>> = new Map()
  constructor() {
    this.toasterHook()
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

}
