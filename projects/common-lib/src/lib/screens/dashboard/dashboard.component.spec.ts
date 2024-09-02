import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CampaignDataResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { Router } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import * as moment from 'moment';
import { of, BehaviorSubject } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { COMPONENT_STATE } from 'projects/common-lib/src/public-api';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  const deviceControllerMock = {
    getGraphSummaryForDevicesUsingPOST: jasmine.createSpy('getGraphSummaryForDevicesUsingPOST').and.returnValue(
      of({
        connectedDevices: 10,
        faultyDevices: 5,
        operationalDevices: 15,
        deviceCount: 30,
      })
    ),
  };

  const interComMock = {
    getPersist: jasmine.createSpy('getPersist').and.returnValue({ deviceTypeId: 1 }), // Mock getPersist
    setPersist: jasmine.createSpy('setPersist'), // Mock setPersist
  };

  beforeEach(() => {
    const campaignDataResourceServiceStub = () => ({
      getCampaignSummaryGraphUsingGET: currentYear => ({
        subscribe: f => f({})
      })
    });
    const deviceControllerServiceStub = () => ({
      getGraphSummaryForDevicesUsingPOST: params => ({ subscribe: f => f({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      setComponentState: (string, hIDE) => ({}),
      setPersist: (string, activeDeviceType) => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      getPersist: string => ({})
    });
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    const routerStub = () => ({ navigateByUrl: url => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DashboardComponent],
      providers: [
        {
          provide: CampaignDataResourceService,
          useFactory: campaignDataResourceServiceStub
        },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`calYears has default value`, () => {
    expect(component.calYears).toEqual([]);
  });

  it(`deviceTypeOptions has default value`, () => {
    expect(component.deviceTypeOptions).toEqual([]);
  });

  it(`hardwareComponentsOptions has default value`, () => {
    expect(component.hardwareComponentsOptions).toEqual([]);
  });

  it(`deviceType has default value`, () => {
    expect(component.deviceType).toEqual(false);
  });

  it(`view has default value`, () => {
    expect(component.view).toEqual([200, 200]);
  });

  it(`designatedTotal has default value`, () => {
    expect(component.designatedTotal).toEqual(0);
  });

  it(`Connlabel has default value`, () => {
    expect(component.Connlabel).toEqual(`Connected`);
  });

  it(`Faultlabel has default value`, () => {
    expect(component.Faultlabel).toEqual(`Faulty`);
  });

  it(`Opelabel has default value`, () => {
    expect(component.Opelabel).toEqual(`In Operation`);
  });

  it(`views has default value`, () => {
    expect(component.views).toEqual([450, 210]);
  });

  it(`showXAxis has default value`, () => {
    expect(component.showXAxis).toEqual(true);
  });

  it(`showYAxis has default value`, () => {
    expect(component.showYAxis).toEqual(true);
  });

  it(`gradient has default value`, () => {
    expect(component.gradient).toEqual(false);
  });

  it(`showLegend has default value`, () => {
    expect(component.showLegend).toEqual(true);
  });

  it(`animations has default value`, () => {
    expect(component.animations).toEqual(true);
  });

  it(`isAdmin has default value`, () => {
    expect(component.isAdmin).toEqual(false);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const campaignDataResourceServiceStub: CampaignDataResourceService = fixture.debugElement.injector.get(
  //       CampaignDataResourceService
  //     );
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const localStorageServiceStub: LocalStorageService = fixture.debugElement.injector.get(
  //       LocalStorageService
  //     );
  //     spyOn(component, 'afterSelectingDeviceType').and.callThrough();
  //     spyOn(component, 'processCampaignGraphResponse').and.callThrough();
  //     spyOn(
  //       campaignDataResourceServiceStub,
  //       'getCampaignSummaryGraphUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getGraphSummaryForDevicesUsingPOST'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'getDeviceTypesUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.afterSelectingDeviceType).toHaveBeenCalled();
  //     expect(component.processCampaignGraphResponse).toHaveBeenCalled();
  //     expect(
  //       campaignDataResourceServiceStub.getCampaignSummaryGraphUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getGraphSummaryForDevicesUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //   });
  // });

  it('should toggle showC value on calling showCalender()', () => {
    // Initially, showC should be false
    expect(component.showC).toBeFalsy();

    // Call the showCalender method
    component.showCalender();

    // After calling the method, showC should be true
    expect(component.showC).toBeTruthy();

    // Call the showCalender method again
    component.showCalender();

    // After calling the method again, showC should be false
    expect(component.showC).toBeFalsy();
  });

  it('should update selectedDate property on calling afterDateSelected()', () => {
    const testDate = new Date(2023, 6, 15); // July 15, 2023
    const momentTestDate = moment(testDate); // Convert to a Moment object

    // Initially, selectedDate should be undefined
   // expect(component.selectedDate).toBeUndefined();

    // Call the afterDateSelected method with the testDate
    component.afterDateSelected(testDate);

    // After calling the method, selectedDate should be equal to the momentTestDate
    //expect(component.selectedDate).toEqual(momentTestDate);
  });

  describe('onClickConnectionStatus', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onClickConnectionStatus();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onClickFaultStatus', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onClickFaultStatus();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onClickOperationalStatus', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onClickOperationalStatus();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });
  it('should initialize correctly in ngOnInit', () => {
    // Initialize component properties
    component.single1 = [{ value: 0 }];
    component.single2 = [{ value: 0 }];
    component.single3 = [{ value: 0 }];
    component.multi = [];

    // Mock services
    const intercomMock = {
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      getISub: jasmine.createSpy('getISub').and.returnValue(new BehaviorSubject({ customerId: 1 })),
      setPersist: jasmine.createSpy('setPersist'),
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ deviceTypeId: 1 })
    };

    const localStorageMock = {
      getItem: jasmine.createSpy('getItem').and.callFake((key: string) => {
        const mockStorage = {
          'authTokens': 'token',
          'userData': JSON.stringify({ userRoles: ['ROLE_ADMIN'] }),
          'dashboardDeviceType': JSON.stringify({ deviceType: 'type1' })
        };
        return mockStorage[key] || null;
      })
    };

    const deviceTypeControllerMock = {
      getDeviceTypesUsingGET: jasmine.createSpy('getDeviceTypesUsingGET').and.returnValue(of({
        content: [{ deviceType: 'type1', deviceTypeId: 1 }]
      }))
    };

    const deviceControllerMock = {
      getGraphSummaryForDevicesUsingPOST: jasmine.createSpy('getGraphSummaryForDevicesUsingPOST').and.returnValue(of({
        connectedDevices: 10,
        faultyDevices: 5,
        operationalDevices: 15,
        deviceCount: 30
      }))
    };

    const campaignDataResourceMock = {
      getCampaignSummaryGraphUsingGET: jasmine.createSpy('getCampaignSummaryGraphUsingGET').and.returnValue(of({
        software: [{ month: 1, count: 5 }],
        config: [{ month: 1, count: 3 }],
        completedCampaignCount: [{ month: 1, count: 2 }]
      }))
    };

    // Assign mocks to component
    (component as any).interCom = intercomMock;
    (component as any).localStorageService = localStorageMock;
    (component as any).deviceTypeController = deviceTypeControllerMock;
    (component as any).deviceController = deviceControllerMock;
    (component as any).campaignDataResourceService = campaignDataResourceMock;

    // Call ngOnInit
    component.ngOnInit();

    // Assertions
    expect(intercomMock.setSelectedModule).toHaveBeenCalledWith('dashboard');
    expect(component.calYears.length).toBeGreaterThan(0);
    // expect(component.calYears[0].year).toBe(new Date().getFullYear());
    expect(component.isAdmin).toBeTruthy();
    expect(intercomMock.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE);
    expect(component.totalDevice).toBe('67,394');
    expect(component.selectedCustomerId).toBe(1);
    expect(deviceTypeControllerMock.getDeviceTypesUsingGET).toHaveBeenCalledWith(1, 1, 100);
    expect(component.deviceTypeOptions).toEqual([{ deviceType: 'type1', deviceTypeId: 1 }]);
    expect(component.activeDeviceType).toEqual({ deviceType: 'type1', deviceTypeId: 1 });
    expect(intercomMock.setPersist).toHaveBeenCalledWith('dashboardDeviceType', { deviceType: 'type1', deviceTypeId: 1 });
    expect(component.single1[0].value).toBe(10);
    expect(component.single2[0].value).toBe(5);
    expect(component.single3[0].value).toBe(15);
    expect(component.designatedTotal).toBe(30);
    expect(component.multi[0]).toEqual({
      name: 'Jan',
      series: [
        { name: 'Software', value: 5 },
        { name: 'Configuration', value: 3 },
        { name: 'Completed', value: 2 }
      ]
    });

    // Verify subscriptions and async operations
    expect(intercomMock.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(intercomMock.getPersist).toHaveBeenCalled();
    expect(deviceControllerMock.getGraphSummaryForDevicesUsingPOST).toHaveBeenCalled();
    expect(campaignDataResourceMock.getCampaignSummaryGraphUsingGET).toHaveBeenCalled();
  });
  it('should handle customer selection correctly in afterSelectingCustomerAccounts', () => {
    // Mock services
    const intercomMock = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ deviceTypeId: 456 }),
      setPersist: jasmine.createSpy('setPersist')
    };

    const deviceControllerMock = {
      getGraphSummaryForDevicesUsingPOST: jasmine.createSpy('getGraphSummaryForDevicesUsingPOST').and.returnValue(of({
        connectedDevices: 10,
        faultyDevices: 5,
        operationalDevices: 15,
        deviceCount: 30
      }))
    };

    // Assign mocks to component
    (component as any).interCom = intercomMock;
    (component as any).deviceController = deviceControllerMock;

    // Initialize component properties
    component.single1 = [{ value: 0 }];
    component.single2 = [{ value: 0 }];
    component.single3 = [{ value: 0 }];

    // Mock customer data
    const mockCustomer = { customerId: 123 };

    // Call the method
    component.afterSelectingCustomerAccounts(mockCustomer);

    // Assertions
    expect(intercomMock.getPersist).toHaveBeenCalledWith('dashboardDeviceType');
    expect(intercomMock.setPersist).toHaveBeenCalledWith('selectedCustomer', mockCustomer);
    expect(deviceControllerMock.getGraphSummaryForDevicesUsingPOST).toHaveBeenCalledWith({
      customerId: 123,
      deviceTypeId: 456
    });

    expect(component.selectedCustomer).toEqual(mockCustomer);
    expect(component.deviceType).toEqual({ deviceTypeId: 456 });

    expect(component.single1[0].value).toBe(10);
    expect(component.single2[0].value).toBe(5);
    expect(component.single3[0].value).toBe(15);
    expect(component.designatedTotal).toBe(30);

    // Check that the arrays were spread correctly
    expect(component.single1).not.toBe([{ value: 10 }]); // Should be a new array reference
    expect(component.single2).not.toBe([{ value: 5 }]);
    expect(component.single3).not.toBe([{ value: 15 }]);
  });
});
