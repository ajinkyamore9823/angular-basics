import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { COMPONENT_STATE, TOASTER_TYPES } from '../kpit-component/models/all.enum';
import { MatDialog } from '@angular/material/dialog';
import { PopupComponent } from '../popup/popup.component';
import { DeviceGroupResponseDTO, RoleDTO, DeviceTypeResponseDTO, UserDetailDTO, CustomerDetailsDTO } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { isArray } from 'util';


@Injectable({
  providedIn: 'root'
})
export class IntercomService {
  model: any = { versionId: new Date().getTime() };
  private intercom: Map<string, BehaviorSubject<any>> = new Map();
  componentState: any = {};
  singleDialoagRef = null;

  public selectedRole: BehaviorSubject<RoleDTO> = new BehaviorSubject<RoleDTO>({});
  public selectedDeviceGroup: BehaviorSubject<DeviceGroupResponseDTO> = new BehaviorSubject<DeviceGroupResponseDTO>({});
  public selectedDevice: BehaviorSubject<DeviceTypeResponseDTO> = new BehaviorSubject<DeviceTypeResponseDTO>({});
  public selectedUser: BehaviorSubject<any> = new BehaviorSubject<any>({});
  // public selectedCustomer: BehaviorSubject<any> = new BehaviorSubject<any>({});


  constructor(private localStorage: LocalStorageService, private dialog: MatDialog, private router: Router, private route: ActivatedRoute) {
    this.toasterHook();
    this.retainState();
    // setInterval(() => { console.log('model state', this.model) }, 1000)
  }

  updateModelState(model) {
    console.log('Update model state');
    this.model = { ...model, ...this.model };
  }

  resetModelState() {
    this.model = { versionId: new Date().getTime() };
  }

  publish(key, val, queryParams?) {
    this.assertMap(key);
    this.setPersist(key, val);
    if (key === 'toaster' || (btoa(JSON.stringify(val)) !== btoa(JSON.stringify(this.model[key])))) {

      this.intercom.get(key).next(val);
      this.model[key] = val;
      if (queryParams) {
        // this.router.navigate(
        //   ['.'],
        //   {
        //     relativeTo: this.route,
        //     queryParams: queryParams,
        //     queryParamsHandling: 'merge', // remove to replace all query params by provided
        //   });
      }
    } else {
      console.warn('No change in', key);
    }
    console.log(key, val, this.model);
  }

  private assertMap(key) {
    if (!this.intercom.has(key)) {
      this.intercom.set(key, new BehaviorSubject(this.model[key]));
    }
  }

  setBreadcrumb(breadcrumbArr: string | string[]) {
    if (isArray(breadcrumbArr)) {
      breadcrumbArr = breadcrumbArr.join(' > ');
    }
    this.publish('breadcrumb', breadcrumbArr, null);
  }

  setSelectedCustomer(customer) {
    if (!customer) { return; }
    this.publish('selectedCustomer', customer, { customerId: customer.customerId });
  }

  set selectionCustomer(customer: any) {
    if (!customer) { return; }
    this.publish('selectionCustomer', customer, { customerId: customer.customerId });
  }

  get selectionCustomer(): any {
    return this.getISub('selectionCustomer');
  }

  set selectedCustomer(val: any) {
    this.setSelectedCustomer(val);
  }

  get selectedCustomer(): any {
    return this.getISub('selectedCustomer');
  }

  set doLogout(v: any) {
    this.publish('LOGOUT', new Date().getTime());
    this.publish('LOGOUT', true);
  }

  get onLogout(): any {
    return this.getISub('LOGOUT');
  }

  setSelectedUser(user) {
    this.publish('selectedUser', user, { userId: user.userId });
  }

  setSelectedRole(role) {
    this.publish('selectedRole', role, { roleId: role.id });
  }

  setSelectedModule(module) {
    this.publish('selectedModule', module, null);
  }

  getISub(key) {
    this.assertMap(key);
    return this.intercom.get(key);
  }

  showToaster(title, description, type, progressPercent?) {
    this.publish('toaster', { title, description, type, progressPercent }, null);
  }

  private toasterHook() {
    this.getISub('toaster').subscribe((msg) => {
      if (msg && msg.title) {
        if (this.singleDialoagRef) {
          this.singleDialoagRef.close();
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
    this.publish(componentSelector, newState, null);
  }

  subscribeComponentState(componentSelector: string) {
    return this.getISub(componentSelector);
  }

  persistState() {
    console.log('persist state', this.componentState);
    this.localStorage.setItem('componentState', JSON.stringify(this.componentState));
  }

  setPersist(key, val) {
    this.localStorage.setItem(key, val);
  }

  getPersist(key) {
    return this.localStorage.getItem(key);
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
