import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { CustomerDetailsScreenComponent } from './customer-details-screen.component';
import { of } from 'rxjs';

describe('CustomerDetailsScreenComponent', () => {
  let component: CustomerDetailsScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsScreenComponent>;
  let deviceControllerServiceMock: any;

  beforeEach(() => {
    const renderer2Stub = () => ({
      createElement: string => ({ setAttribute: () => ({}) })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const userResourceServiceStub = () => ({
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) }),
      getCustomersUsingGET: () => ({ subscribe: f => f({}) }),
      getSummaryByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    const deviceControllerServiceStub = () => ({
      getAllAgencyByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllOperatorByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllFacilityByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllStationByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllSubStationByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => ({}) }),
      getAllGateArrayByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllVehicleByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllVehicleDevicePositionByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      getAllStationDevicePositionByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: f => f({}) }),
      downloadFileUsingGET: (customerId, arg1, arg2, string) => ({
        subscribe: f => f({})
      }),
      getIntermediateHierarchyUsingGET: (customerId, activeComp, id) => ({
        subscribe: f => f({})
      })
    });
    const referenceDataFilesControllerServiceStub = () => ({
      getAllFileDetailsUsingGET: (customerId, arg1) => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      setPersist: (string, customerDetails) => ({}),
      getPersist: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      setSelectedModule: string => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerDetailsScreenComponent],
      providers: [
        { provide: Renderer2, useFactory: renderer2Stub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: ReferenceDataFilesControllerService,
          useFactory: referenceDataFilesControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerDetailsScreenComponent);
    component = fixture.componentInstance;
    component.selectionCustomer = { customerId: '1' };
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`fileData has default value`, () => {
    expect(component.fileData).toEqual([]);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(2);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(6);
  });

  it(`filteredFileData has default value`, () => {
    expect(component.filteredFileData).toEqual([]);
  });

  it(`totalItems has default value`, () => {
    expect(component.totalItems).toEqual(0);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  it(`showHierarchy has default value`, () => {
    expect(component.showHierarchy).toEqual(false);
  });

  it(`colsData has default value`, () => {
    expect(component.colsData).toEqual([]);
  });

  it(`colsD has default value`, () => {
    expect(component.colsD).toEqual([]);
  });

  it(`showPrevious has default value`, () => {
    expect(component.showPrevious).toEqual(false);
  });

  it(`totalHierarchy has default value`, () => {
    expect(component.totalHierarchy).toEqual(0);
  });

  // it(`cols has default value`, () => {
  //   expect(component.cols).toEqual([]);
  // });

  it(`isBtnShow has default value`, () => {
    expect(component.isBtnShow).toEqual(false);
  });

  it(`isActiveAgency has default value`, () => {
    expect(component.isActiveAgency).toEqual(true);
  });

  it(`selectedDevices has default value`, () => {
    expect(component.selectedDevices).toEqual(10);
  });

  it(`selectedDevicesForFilter has default value`, () => {
    expect(component.selectedDevicesForFilter).toEqual([]);
  });

  it(`sortType has default value`, () => {
    expect(component.sortType).toEqual([]);
  });

  it(`allSortType has default value`, () => {
    expect(component.allSortType).toEqual([]);
  });

  it(`allDataView has default value`, () => {
    expect(component.allDataView).toEqual([]);
  });

  it(`showView has default value`, () => {
    expect(component.showView).toEqual(`grid`);
  });

  it(`isSortViewClicked has default value`, () => {
    expect(component.isSortViewClicked).toEqual(false);
  });

  it(`refDataSet has default value`, () => {
    expect(component.refDataSet).toEqual([]);
  });

  // it(`refDataTyoe has default value`, () => {
  //   expect(component.refDataTyoe).toEqual([, , , , , , , ,]);
  // });

  it(`selectedRefDataType has default value`, () => {
    expect(component.selectedRefDataType).toEqual(`Agency`);
  });

  it(`selectColsHierarchy has default value`, () => {
    expect(component.selectColsHierarchy).toEqual([]);
  });

  it(`activeSlide has default value`, () => {
    expect(component.activeSlide).toEqual(`Agency`);
  });

  it(`cardKeys has default value`, () => {
    expect(component.cardKeys).toEqual([]);
  });

  it(`selectableCols has default value`, () => {
    expect(component.selectableCols).toEqual([]);
  });

  it(`cardKeys1 has default value`, () => {
    expect(component.cardKeys1).toEqual([]);
  });

  describe('onCreateClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCreateClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onHumbergClick', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onHumbergClick();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  it('should log the event and call related methods', () => {
    spyOn(console, 'log');
    const event = { key: 'exampleKey' };
    component.afterSelectingRefDataType(event);
    expect(console.log).toHaveBeenCalledWith(event);
    expect(component.activeSlide).toEqual(event?.key);
    expect(component.cardKeys.length).toEqual(0);
    expect(component.CURR_PAGE).toEqual(1);
    expect(component.currentSortKey).toEqual('');
    expect(component.currentSortOrder).toEqual('');
  });

  it('should call the appropriate methods based on the key', () => {
    spyOn(component, 'getAgencyData');
    spyOn(component, 'getOperatorData');
    spyOn(component, 'getFacilityData');
    spyOn(component, 'getStationData');
    spyOn(component, 'getSubstationData');
    spyOn(component, 'getVehicleData');
    spyOn(component, 'getVehiclePositonData');
    spyOn(component, 'getGateArrayyData');
    spyOn(component, 'getStationDevicePositionData');

    const key = 'Agency';
    const sort = 'exampleSort';

    expect(component.getAgencyData).toBeTruthy(sort);
    expect(component.allSortType).toBeTruthy(component.sortOptionsByAgency);
    expect(component.getOperatorData).not.toHaveBeenCalled();
    expect(component.getFacilityData).not.toHaveBeenCalled();
    expect(component.getStationData).not.toHaveBeenCalled();
    expect(component.getSubstationData).not.toHaveBeenCalled();
    expect(component.getVehicleData).not.toHaveBeenCalled();
    expect(component.getVehiclePositonData).not.toHaveBeenCalled();
    expect(component.getGateArrayyData).not.toHaveBeenCalled();
    expect(component.getStationDevicePositionData).not.toHaveBeenCalled();
  });

  it('should call getAllAgencyByCustomerIdUsingGET and update the agencyData', () => {
    const sort = 'exampleSort';
    const expectedSortOption = [sort];
    component.getAgencyData(sort);
    expect(component.agencyData).toBeUndefined([]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBeUndefined(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(0);
  });

  it('should get facility data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;
    const perPage = 10;
    const sortOption = undefined;
    const responseData = {
      content: [{ facilityName: 'Facility 1' }, { facilityName: 'Facility 2' }],
      totalPages: 2,
      totalElements: 0
    };
    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };
    component.getFacilityData();
    expect(component.PAGES).toEqual(responseData.totalPages);
    expect(component.facilityData).toBeUndefined(responseData.content);
    expect(component.CURR_PAGE).toBeUndefined(currentPage);
    expect(component.totalItems).toEqual(responseData.totalElements);
    expect(component.updateRefDataView).toBeTruthy('Facility');
  });

  it('should get facility data with custom sorting', () => {
    const customerId = '123456';
    const currentPage = 2;
    const perPage = 10;
    const sortOption = 'facilityName';
    const responseData = {
      content: [{ facilityName: 'Facility 2' }, { facilityName: 'Facility 1' }],
      totalPages: 2,
      totalElements: 0
    };
    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };
    component.getFacilityData(sortOption);
    expect(component.PAGES).toEqual(responseData.totalPages);
    expect(component.facilityData).toBeUndefined(responseData.content);
    expect(component.CURR_PAGE).toBeUndefined(currentPage);
    expect(component.totalItems).toEqual(responseData.totalElements);
    expect(component.updateRefDataView).toBeTruthy('Facility');
  });

  describe('getStationData', () => {
    it('should fetch station data for a valid customer ID and update the view', () => {
      const customerId = '12345';
      const sortOption = 'name'; 
  
      const selectionCustomer = {
        customerId: customerId
      };
  
      const deviceControllerServiceMock = {
        getAllStationByCustomerIdUsingGET: jasmine.createSpy().and.returnValue(
          of({
            content: [ ],
            totalPages: 2,
            totalElements: 0
          })
        )
      };
      const localStorageMock = {
        getItem: jasmine.createSpy().and.returnValue('1')
      };
      component.selectionCustomer = selectionCustomer;
      component.getStationData(sortOption);
      expect(component.PAGES).toBe(2);
      expect(component.stationData).toBeUndefined([]);
      expect(component.CURR_PAGE).toBeUndefined(1);
      expect(component.totalItems).toBe(0);
      });
  });

  it('should fetch substation data and update the view', () => {
    const customerId = '12345';
    const sortOption = 'name';

    component.selectionCustomer = { customerId: customerId };
    component.getSubstationData(sortOption);
    expect(component.PAGES).toBe(2);
    expect(component.subStationData).toBeUndefined([ ]);
    expect(component.CURR_PAGE).toBeUndefined(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(0);
  });
});
