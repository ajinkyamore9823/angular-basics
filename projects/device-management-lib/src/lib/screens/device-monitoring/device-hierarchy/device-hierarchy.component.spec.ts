import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { DeviceHierarchyComponent } from './device-hierarchy.component';

describe('DeviceHierarchyComponent', () => {
  let component: DeviceHierarchyComponent;
  let fixture: ComponentFixture<DeviceHierarchyComponent>;

  beforeEach(() => {
    const deviceControllerServiceStub = () => ({
      getDeviceByIdUsingGET: deviceId => ({ subscribe: f => f({}) }),
      getDeviceHierarchyByDeviceIdUsingGET: deviceId => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setPersist: (string, data) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceHierarchyComponent],
      providers: [
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(DeviceHierarchyComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`deviceId has default value`, () => {
    expect(component.deviceId).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(component, 'fetchInfo').and.callThrough();
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(component.fetchInfo).toHaveBeenCalled();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });
});
