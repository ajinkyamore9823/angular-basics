import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerSelectionScreenComponent } from './customer-selection-screen.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { UserResourceService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService, LocalStorageService } from 'common-lib';
import { TranslateModule } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';


describe('CustomerSelectionScreenComponent', () => {
  let component: CustomerSelectionScreenComponent;
  let fixture: ComponentFixture<CustomerSelectionScreenComponent>;
  let mockCustomerDetails = {
    content:[{imageUrl: '', name:'customer1'}]
  }
  beforeEach(() => {
    const routerStub = {
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };
    const userResourceServiceStub = () => ({
      getSpecificDetailsForCustomerUsingGET: (id) => ({ subscribe: (callback) => callback(mockCustomerDetails)}),
      getCustomersByIdUsingGET: (id) =>({ subscribe: (callback) => callback() })
    });
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      getPersist: string => ({}),
      publish: (key,value)=>({}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      showToaster: jasmine.createSpy('showToaster'),
      setPersist: jasmine.createSpy('setPersist')
    });
    const localStorageStub = {
      getItem: jasmine.createSpy('getItem').and.callFake(key => {
        if (key === 'authTokens') {
          return JSON.stringify('fakeAuthToken');
        }
        if (key === 'userData') {
          return JSON.stringify({ id: 1 });
        }
        return null;
      })
    };
  
    const mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: key => true
        }
      }
    };
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports : [MatMenuModule,HttpClientTestingModule,TranslateModule.forRoot()],
      declarations: [CustomerSelectionScreenComponent],
      providers: [
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: Router, useValue: routerStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: LocalStorageService, useValue: localStorageStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerSelectionScreenComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call interCom methods and set loggedUser on ngOnInit', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);

    component.ngOnInit();
    expect(intercomServ.setSelectedModule).toHaveBeenCalledWith('user-mgmt');
    expect(intercomServ.setComponentState).toHaveBeenCalledWith('user-mgmt-lib-sidebar', 'HIDE');
    expect(intercomServ.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', 'HIDE');
  });

  it('should show toaster if initialWelcom param is present', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    component.ngAfterViewInit();
    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should update search model and filter contents', () => {
    component.customerList = [{ name: 'Alice' }, { name: 'Bob' }];
    const event = 'a';
    component.updateSearchModel(event);
    expect(component.filteredContents).toEqual([{ name: 'Alice' }]);
  });

  it('should not update search model and filter contents', () => {
    component.customerList = [{ name: 'Alice' }, { name: 'Bob' }];
    const event = '';
    component.updateSearchModel(event);
    expect(component.filteredContents).toEqual(null);
    expect(component.filteredAplhabeticallySortedCustomerList).toEqual(null);
  });

  it('should navigate to user details on selectCustomer', () => {
    const customer = { customerId: 1 };
    const userServcice:UserResourceService = fixture.debugElement.injector.get(UserResourceService);
    spyOn(userServcice,'getCustomersByIdUsingGET').and.callThrough();
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    const router:Router = fixture.debugElement.injector.get(Router);

    component.selectCustomer(customer);
    
    expect(userServcice.getCustomersByIdUsingGET).toHaveBeenCalledWith(1);
    expect(intercomServ.setPersist).toHaveBeenCalledWith('selectedCustomer', customer);
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/identity-and-governance/user-details');
  });

});