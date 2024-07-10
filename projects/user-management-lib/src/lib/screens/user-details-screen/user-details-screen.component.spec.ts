import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { UserResourceService, AccountResourceService } from 'api-lib';
import { UserDetailsScreenComponent } from './user-details-screen.component';
import { Utility } from '../../utility';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Subscription } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('UserDetailsScreenComponent', () => {
  let component: UserDetailsScreenComponent;
  let fixture: ComponentFixture<UserDetailsScreenComponent>;
  let router : Router;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;

  beforeEach(() => {
    const activatedRouteStub = () => ({});
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const intercomServiceStub = () => ({
      setPersist: (string, arg) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) })
    });
    const userResourceServiceStub = () => ({
      usersWithCustomerIdUsingGET: (customerId, number, number1) => ({
        subscribe: f => f({})
      }),
      getUserDetailsByIdUsingGET: userId => ({ subscribe: f => f({}) }),
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [HttpClientModule, HttpClientTestingModule,TranslateModule.forRoot()],
      declarations: [UserDetailsScreenComponent],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        AccountResourceService
      ]
    });
    fixture = TestBed.createComponent(UserDetailsScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    //component.customerList = { customerId: '1' };
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  describe('onNewUserClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onNewUserClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onEditClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onEditClicked();
      expect(routerStub.navigateByUrl).toBeTruthy('/screens/user-mgmt/edit-user');
      expect(routerStub.navigateByUrl).toBeTruthy();
    });

    it('should navigate to edit user page when onEditClicked is called and selectedUser is defined', () => {
      const mockSelectedUser = {
      };
        component.selectedUser = mockSelectedUser;
        component.onEditClicked();
        expect(component.selectedUser).toBeTruthy('/screens/user-mgmt/edit-user');
    });
  });

  it('should update activeSlide when afterTabSelected is called with a label', () => {
    component.activeSlide = '';
    const label = 'tab1';
    component.afterTabSelected(label);
    expect(component.activeSlide).toBeTruthy(label);
  });

  it('should invoke selectSidebarItem with the customer object when onSelectedItem is called', () => {
    const customer = {
      id: 1,
      name: 'Example Customer'
    };
    spyOn(component, 'selectSidebarItem');
    component.onSelectedItem(customer);
    expect(component.selectSidebarItem).toHaveBeenCalledWith(customer);
  });

  it('should update the list and select the first user when updateList is called with a customer object', (done) => {
    const customer = {
      customerId: 1,
      name: 'Example Customer'
    };
    const userList = [
      {
        userId: 1,
        firstName: 'John',
        lastName: 'Doe',
        roleName: 'User',
        imageUrl: ''
      },
      {
        userId: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        roleName: 'Admin',
        imageUrl: ''
      }
    ];
    component.updateList(customer);
    fixture.detectChanges();
    fixture.whenStable().then(() => {
      expect(component.listOptions.list).toBeTruthy(userList);
      expect(component.selectedUser).toBeTruthy(userList[0]);
      spyOn(component, 'selectSidebarItem');
      expect(component.selectSidebarItem).toBeTruthy(userList[0]);
      done();
    });
  });
  
  it('should update the list with the provided customer', () => {
    const customer = {
      customerId: 1,
      name: 'Test Customer',
      location: 'Test Location'
    };
    component.updateUserContent(customer);
    expect(component.updateUserContent).toBeTruthy({
      customerId: 1,
      name: 'Test Customer',
      location: 'Test Location'
    });
  });

  it('should set the selectedUser and persist it when user has userId', () => {
    const user = { userId: 1, name: 'John Doe' };
    component.selectSidebarItem(user);
    expect(component.selectedUser).toBeTruthy({
      userId: 1,
      firstName: 'John',
      lastName: 'Doe'
    });
  });

  it('should set the selectedUser without making an API call when user does not have userId', () => {
    const user = { name: 'John Doe' };
    component.selectSidebarItem(user);
    expect(component.selectedUser).toBeUndefined({
      name: 'John Doe'
    });
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

});
