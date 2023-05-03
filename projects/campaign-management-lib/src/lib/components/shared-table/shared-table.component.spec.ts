import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { SharedTableComponent } from './shared-table.component';

describe('SharedTableComponent', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;

  beforeEach(() => {
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SharedTableComponent],
      providers: [
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub }
      ]
    });
    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Table File Name`,
      `Version Number`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `CONFIGURATION PACKAGE MANIFEST FILE`,
      `VERSION NUMBER`,
      `DATE`
    ]);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`Configuration Tables`, `Upload File`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Configuration Tables`);
  });

  it(`isCompValid has default value`, () => {
    expect(component.isCompValid).toEqual(true);
  });

  it(`deviceTypeOptions has default value`, () => {
    expect(component.deviceTypeOptions).toEqual([]);
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'getDeviceTypesUsingGET'
  //     ).and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });
});
