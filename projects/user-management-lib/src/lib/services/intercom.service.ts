import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserManagementModel } from '../models/uml.model';

@Injectable({
  providedIn: 'root'
})
export class IntercomService {
  private model: UserManagementModel = UserManagementModel.getInstance()
  private intercom: Map<string, BehaviorSubject<any>> = new Map()
  constructor() { }

  private publish(key, val) {
    this.assertMap(key);
    this.intercom.get(key).next(val)
  }
  private assertMap(key) {
    if (!this.intercom.has(key)) {
      this.intercom.set(key, new BehaviorSubject(this.model[key]))
    }
  }

  setSelectedCustomer(customer) {
    this.model.selectedCustomer = customer;
    this.publish('selectedCustomer', this.model.selectedUser)
  }
  setSelectedUser(user) {
    this.model.selectedUser = user;
    this.publish('selectedUser', this.model.selectedUser)
  }

  getIntercomSubscriptionOnModelKey(key) {
    this.assertMap(key);
    return this.intercom.get(key)
  }


}
