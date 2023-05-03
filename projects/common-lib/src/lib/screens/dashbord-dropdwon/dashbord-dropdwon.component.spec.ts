import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { DashbordDropdwonComponent } from './dashbord-dropdwon.component';

describe('DashbordDropdwonComponent', () => {
  let component: DashbordDropdwonComponent;
  let fixture: ComponentFixture<DashbordDropdwonComponent>;

  beforeEach(() => {
    const userResourceServiceStub = () => ({
      getSpecificDetailsForCustomerUsingGET: id => ({ subscribe: f => f({}) }),
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      subscribeComponentState: string => ({ subscribe: f => f({}) }),
      setPersist: (string, d) => ({}),
      publish: (string, item) => ({})
    });
    const localStorageServiceStub = () => ({
      getItem: string => ({}),
      setItem: (string, arg) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DashbordDropdwonComponent],
      providers: [
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub }
      ]
    });
    fixture = TestBed.createComponent(DashbordDropdwonComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`allCustomers has default value`, () => {
    expect(component.allCustomers).toEqual([]);
  });

  it(`filteredCustomers has default value`, () => {
    expect(component.filteredCustomers).toEqual([]);
  });

  it(`dropdownToggle has default value`, () => {
    expect(component.dropdownToggle).toEqual(false);
  });

  // it(`componentState has default value`, () => {
  //   expect(component.componentState).toEqual(COMPONENT_STATE.SHOW);
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const localStorageServiceStub: LocalStorageService = fixture.debugElement.injector.get(
  //       LocalStorageService
  //     );
  //     spyOn(component, 'getCustomerProfileLetters').and.callThrough();
  //     spyOn(component, 'selectCustomer').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'getSpecificDetailsForCustomerUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'subscribeComponentState').and.callThrough();
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getCustomerProfileLetters).toHaveBeenCalled();
  //     expect(component.selectCustomer).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.getSpecificDetailsForCustomerUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.subscribeComponentState).toHaveBeenCalled();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //   });
  // });
});
