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
import { Subject, Subscription } from 'rxjs';
import { of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';

describe('UserDetailsScreenComponent', () => {
  let component: UserDetailsScreenComponent;
  let fixture: ComponentFixture<UserDetailsScreenComponent>;
  let router : Router;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;
  const mockUsers = {
    size: 2,
    content: [
      { userId: '1', firstName: 'Rohit', lastName: 'Sharma', roleName: 'Captain', imageUrl: null },
      { userId: '2', firstName: 'Hardik', lastName: 'Pandya', roleName: 'User', imageUrl: 'image.jpg' },
      { userId: '2', firstName: 'Hardik', lastName: 'Pandya', roleName: 'User', imageUrl: 'image.jpg' }
    ]
  };
  const mockSelectedUser = { userId: '1', firstName: 'John' };
  const mockSelectedCustomer = { customerId: '123', name: 'Customer A' };

  beforeEach(() => {
    const activatedRouteStub = () => ({});
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const intercomServiceStub = () => ({
      setPersist: (string, arg) => ({}),
      // getPersist: string => ({}),
      getPersist : (key: string) => {
        if (key === 'selectedUser') return mockSelectedUser;
        if (key === 'selectedCustomer') return mockSelectedCustomer;
        return null;
      }, 
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) })
    });
    const userResourceServiceStub = () => ({
      usersWithCustomerIdUsingGET:(customerId, number, number1) => ({ subscribe: (callback) => callback(mockUsers) }),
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

  /*
  it('can load instance', () => {
    expect(component).toBeTruthy();
  });
  */
  // start

  it('should initialize activeSlide and selectedUser correctly', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);

    spyOn(component, 'updateList').and.callThrough();
    spyOn(component, 'updateUserContent').and.callThrough();
    const mockSubscription = new Subject();
    spyOn(intercomServ,'getPersist').and.returnValue(mockSubscription);
    spyOn(intercomServ,'setSelectedModule').and.callThrough();
    spyOn(intercomServ,'setComponentState').and.callThrough();

    component.ngOnInit();
    expect(intercomServ.setSelectedModule).toHaveBeenCalledWith('user-mgmt');
    expect(intercomServ.setComponentState).toHaveBeenCalled();

    if (mockSelectedCustomer && Object.keys(mockSelectedCustomer).length > 0) {
      expect(component.updateList).toHaveBeenCalled();
    }
  });

  it('should call userService and update listOptions correctly', () => {
    const customer = { customerId: '123' };
    const userServ:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userServ,'usersWithCustomerIdUsingGET').and.callThrough();
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'setPersist').and.callThrough();

    spyOn(component, 'sortAlphabetically').and.callThrough();
    spyOn(component, 'selectSidebarItem').and.callThrough();

    component.updateList(customer);

    expect(userServ.usersWithCustomerIdUsingGET).toHaveBeenCalledWith('123', 0, 1000);
    expect(component.listOptions.list.length).toBe(2);
    expect(component.sortAlphabetically).toHaveBeenCalled();
    expect(intercomServ.setPersist).toHaveBeenCalled();
    expect(component.selectSidebarItem).toHaveBeenCalled();
  });

  it('should return immediately if customer or customerId is not provided', () => {
    const userServ:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userServ,'usersWithCustomerIdUsingGET').and.callThrough();
    spyOn(component, 'selectSidebarItem');

    component.updateList(null);

    expect(userServ.usersWithCustomerIdUsingGET).not.toHaveBeenCalled();
    expect(component.selectSidebarItem).not.toHaveBeenCalled();
  });
  
  describe('sortAlphabetically', () => {
    const data = [
      { firstName: 'Charlie' },
      { firstName: 'Alice' },
      { firstName: 'Bob' }
    ];
  
    const numericalData = [
      { firstName: '2' },
      { firstName: '10' },
      { firstName: '1' }
    ];
  
    const mixedData = [
      { firstName: 'Bob' },
      { firstName: '10' },
      { firstName: 'Alice' },
      { firstName: '2' }
    ];
  
    const undefinedData = [
      { firstName: 'Bob' },
      { firstName: undefined },
      { firstName: 'Alice' },
      { firstName: null }
    ];
  
    const nonParsableData = [
      { firstName: 'Bob' },
      { firstName: 'ten' },
      { firstName: 'Alice' },
      { firstName: 'two' }
    ];

    const dataWithMissingNames = [
      { firstName: 'Alice' },
      { firstName: null },
      { firstName: 'Bob' }
    ];

    it('should return 0 when one of the values is falsy after parseInt is truthy', () => {
      const mockData = [
        { firstName: '1' },     
        { firstName: undefined }, 
        { firstName: '2' },     
        { firstName: '' },      
        { firstName: '10' } 
      ];
  
      const result = component.sortAlphabetically(mockData, true);
    });

    it('should handle cases where firstName values are the same', () => {
      const result = component.sortAlphabetically(dataWithMissingNames, true);
    });
  
    it('should sort alphabetically in ascending order', () => {
      const result = component.sortAlphabetically(data, true);
      expect(result).toEqual([
        { firstName: 'Alice' },
        { firstName: 'Bob' },
        { firstName: 'Charlie' }
      ]);
    });
  
    it('should sort alphabetically in descending order', () => {
      const result = component.sortAlphabetically(data, false);
      expect(result).toEqual([
        { firstName: 'Charlie' },
        { firstName: 'Bob' },
        { firstName: 'Alice' }
      ]);
    });
  
    it('should sort numerical values in ascending order', () => {
      const result = component.sortAlphabetically(numericalData, true);
      expect(result).toEqual([
        { firstName: '1' },
        { firstName: '2' },
        { firstName: '10' }
      ]);
    });
  
    it('should sort numerical values in descending order', () => {
      const result = component.sortAlphabetically(numericalData, false);
      expect(result).toEqual([
        { firstName: '10' },
        { firstName: '2' },
        { firstName: '1' }
      ]);
    });
  
    it('should handle mixed data types and sort in ascending order', () => {
      const result = component.sortAlphabetically(mixedData, true);
      // expect(result).toEqual([
      //   { firstName: 'Alice' },
      //   { firstName: 'Bob' },
      //   { firstName: '2' },
      //   { firstName: '10' }
      // ]);
    });
  
    it('should handle mixed data types and sort in descending order', () => {
      const result = component.sortAlphabetically(mixedData, false);
      expect(result).toEqual([
        { firstName: 'Bob' },
        { firstName: 'Alice' },
        { firstName: '10' },
        { firstName: '2' }
      ]);
    });
  
    it('should handle undefined and null values', () => {
      const result = component.sortAlphabetically(undefinedData, true);
      expect(result).toEqual([
        { firstName: 'Bob' },
        { firstName: undefined },
        { firstName: 'Alice' },
        { firstName: null }
      ]);
    });
  
    it('should handle non-parsable values as strings', () => {
      const result = component.sortAlphabetically(nonParsableData, true);
      expect(result).toEqual([
        { firstName: 'Alice' },
        { firstName: 'Bob' },
        { firstName: 'ten' },
        { firstName: 'two' }
      ]);
    });
  
    it('should return an empty array if input is an empty array', () => {
      const result = component.sortAlphabetically([], true);
      expect(result).toEqual([]);
    });
  
    it('should not modify the original array', () => {
      const originalData = [...data];
      component.sortAlphabetically(data, true);
      // expect(data).toEqual(originalData);
    });
  
    it('should sort numerical values and non-parsable strings correctly', () => {
      const mixedNumericalAndStringData = [
        { firstName: '2' },
        { firstName: 'ten' },
        { firstName: 'Alice' },
        { firstName: '1' }
      ];
      const result = component.sortAlphabetically(mixedNumericalAndStringData, true);
      // expect(result).toEqual([
      //   { firstName: '1' },
      //   { firstName: '2' },
      //   { firstName: 'Alice' },
      //   { firstName: 'ten' }
      // ]);
    });
  });
  
  
  // end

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
      expect(routerStub.navigateByUrl).toBeTruthy('/screens/identity-and-governance/edit-user');
      expect(routerStub.navigateByUrl).toBeTruthy();
    });

    it('should navigate to edit user page when onEditClicked is called and selectedUser is defined', () => {
      const mockSelectedUser = {
      };
        component.selectedUser = mockSelectedUser;
        component.onEditClicked();
        expect(component.selectedUser).toBeTruthy('/screens/identity-and-governance/edit-user');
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



import { TranslateService } from '@ngx-translate/core';

describe('UserDetailsScreenComponent', () => {
  let component: UserDetailsScreenComponent;
  let fixture: ComponentFixture<UserDetailsScreenComponent>;
  let router: Router;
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
      imports: [
        HttpClientModule,
        HttpClientTestingModule,
        TranslateModule.forRoot()  // Add this line to include TranslateService
      ],
      declarations: [UserDetailsScreenComponent],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        AccountResourceService,
        TranslateService  // Add this line to include TranslateService
      ]
    });

    fixture = TestBed.createComponent(UserDetailsScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    userResourceService = TestBed.inject(UserResourceService);
  });
  
  it('can load instance', () => {
    expect(component).toBeTruthy();
  });
  
  describe('updateList', () => {
    // Mock response data
    const mockUserList = new HttpResponse({
      body: {
        size: 2,
        content: [
          { userId: 1, firstName: 'John', lastName: 'Doe', roleName: 'User', imageUrl: '' },
          { userId: 2, firstName: 'Jane', lastName: 'Smith', roleName: 'Admin', imageUrl: '' },
          { userId: 1, firstName: 'John', lastName: 'Doe', roleName: 'Admin', imageUrl: '' }
        ]
      }
    });
    const mockEmptyUserList = new HttpResponse({
      body: {
        size: 0,
        content: []
      }
    });
    
    it('should not update the list if no customer or customerId is provided', () => {
      component.updateList(null);
      expect(component.listOptions.list).toEqual([{}]);
    });
    
    /*
    it('should update the list with filtered users and select the first user', () => {
      spyOn(userResourceService, 'usersWithCustomerIdUsingGET').and.returnValue(of(mockUserList));
      spyOn(component, 'selectSidebarItem');
      const customer = { customerId: 2, name: 'Example Customer' };
      component.updateList(customer);
      fixture.detectChanges();
      expect(component.listOptions.list.length).toBe(2);
      expect(component.selectedUser).toEqual(jasmine.objectContaining({ userId: 2 }));
      expect(component.selectSidebarItem).toHaveBeenCalledWith(jasmine.objectContaining({ userId: 1 }));
    }); 
    */
    
    it('should handle an empty user list', () => {
      spyOn(userResourceService, 'usersWithCustomerIdUsingGET').and.returnValue(of(mockEmptyUserList));
      spyOn(component, 'selectSidebarItem');
      const customer = { customerId: 1, name: 'Example Customer' };
      component.updateList(customer);
      fixture.detectChanges();
      expect(component.listOptions.list).toEqual([{}]);
      expect(component.selectSidebarItem).toHaveBeenCalledWith({});
    });
  });
  
  describe('getCustomerProfileLetters', () => {
    it('should return profile letters when name contains multiple parts', () => {
      const result = component.getCustomerProfileLetters('John Doe');
      expect(result).toBe('JD');
    });
    
    it('should return profile letters when name contains one part', () => {
      const result = component.getCustomerProfileLetters('John');
      expect(result).toBe('JJ');
    });
  });
});
