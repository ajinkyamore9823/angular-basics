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

describe('CustomerDetailsScreenComponent', () => {
  let component: CustomerDetailsScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsScreenComponent>;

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
      ) => ({ subscribe: f => f({}) }),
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

  // it(`selectCols has default value`, () => {
  //   expect(component.selectCols).toEqual([, , , , , ,]);
  // });

  // it(`dataViewOptions has default value`, () => {
  //   expect(component.dataViewOptions).toEqual([,]);
  // });

  // it(`sortOptionsByAgency has default value`, () => {
  //   expect(component.sortOptionsByAgency).toEqual([, , ,]);
  // });

  // it(`sortOptionsByOperator has default value`, () => {
  //   expect(component.sortOptionsByOperator).toEqual([, , , ,]);
  // });

  // it(`sortOptionsByStations has default value`, () => {
  //   expect(component.sortOptionsByStations).toEqual([, , , , ,]);
  // });

  // it(`sortOptionsByFacility has default value`, () => {
  //   expect(component.sortOptionsByFacility).toEqual([, , , , ,]);
  // });

  // it(`sortOptionsByListOfVehicles has default value`, () => {
  //   expect(component.sortOptionsByListOfVehicles).toEqual([, ,]);
  // });

  // it(`sortOptionsByPosition has default value`, () => {
  //   expect(component.sortOptionsByPosition).toEqual([, , , ,]);
  // });

  // it(`sortOptionsByGateArrays has default value`, () => {
  //   expect(component.sortOptionsByGateArrays).toEqual([, , ,]);
  // });

  // it(`sortOptionsBySubStation has default value`, () => {
  //   expect(component.sortOptionsBySubStation).toEqual([, ,]);
  // });

  // it(`sortOptionsByStationDevicePosition has default value`, () => {
  //   expect(component.sortOptionsByStationDevicePosition).toEqual([
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //   ]);
  // });

  // it(`sortOptions2 has default value`, () => {
  //   expect(component.sortOptions2).toEqual([, , , ,]);
  // });

  // it(`selectColsForAgency has default value`, () => {
  //   expect(component.selectColsForAgency).toEqual([, , ,]);
  // });

  // it(`selectColsForOperator has default value`, () => {
  //   expect(component.selectColsForOperator).toEqual([, , , ,]);
  // });

  // it(`selectColsForStation has default value`, () => {
  //   expect(component.selectColsForStation).toEqual([, , , ,]);
  // });

  // it(`selectColsForFacility has default value`, () => {
  //   expect(component.selectColsForFacility).toEqual([, , , , ,]);
  // });

  // it(`selectColsForListOfVehicles has default value`, () => {
  //   expect(component.selectColsForListOfVehicles).toEqual([, ,]);
  // });

  // it(`selectColsForPosition has default value`, () => {
  //   expect(component.selectColsForPosition).toEqual([, , , ,]);
  // });

  // it(`selectColsForGateArrays has default value`, () => {
  //   expect(component.selectColsForGateArrays).toEqual([, , ,]);
  // });

  // it(`selectColsForSubStation has default value`, () => {
  //   expect(component.selectColsForSubStation).toEqual([, ,]);
  // });

  // it(`selectColsForStationDevicePosition has default value`, () => {
  //   expect(component.selectColsForStationDevicePosition).toEqual([
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //     ,
  //   ]);
  // });

  // it(`selectColsForFile has default value`, () => {
  //   expect(component.selectColsForFile).toEqual([, , ,]);
  // });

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

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'updateCustomerContent').and.callThrough();
  //     spyOn(component, 'updateRefDataView').and.callThrough();
  //     spyOn(component, 'getHierarchyData').and.callThrough();
  //     spyOn(userResourceServiceStub, 'getCustomersUsingGET').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getAllAgencyByCustomerIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.updateCustomerContent).toHaveBeenCalled();
  //     expect(component.updateRefDataView).toHaveBeenCalled();
  //     expect(component.getHierarchyData).toHaveBeenCalled();
  //     expect(userResourceServiceStub.getCustomersUsingGET).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getAllAgencyByCustomerIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  describe('onHumbergClick', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onHumbergClick();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  // describe('onViewExistingFiles', () => {
  //   it('makes expected calls', () => {
  //     const referenceDataFilesControllerServiceStub: ReferenceDataFilesControllerService = fixture.debugElement.injector.get(
  //       ReferenceDataFilesControllerService
  //     );
  //     spyOn(
  //       referenceDataFilesControllerServiceStub,
  //       'getAllFileDetailsUsingGET'
  //     ).and.callThrough();
  //     component.onViewExistingFiles();
  //     expect(
  //       referenceDataFilesControllerServiceStub.getAllFileDetailsUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });
});
