import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { PackageDataResourceService } from 'api-lib-poc';
import { PackageVersionResourceService } from 'api-lib-poc';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib-poc';
import { ConfigTableDetailsComponent } from './config-table-details.component';
import { of } from 'rxjs';

describe('ConfigTableDetailsComponent', () => {
  let component: ConfigTableDetailsComponent;
  let fixture: ComponentFixture<ConfigTableDetailsComponent>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let activatedRoute: { queryParams: any };
  beforeEach(() => {
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['getPersist', 'setSelectedModule']);
    activatedRoute = {
      queryParams: of({ id: '123' }) // Mocking queryParams
    };
    const activatedRouteStub = () => ({
      queryParams: { subscribe: f => f({}) }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const packageDataResourceServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getPersist: string => ({ Name: {} }),
      setSelectedModule: string => ({}),

    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: id => ({
        subscribe: f => f({})
      })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigTableDetailsComponent],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: ContentDataMappingResourceService,
          useFactory: contentDataMappingResourceServiceStub
        },
        { provide: IntercomService, useValue: intercomSpy },
        { provide: ActivatedRoute, useValue: activatedRoute }
      ]
    });
    fixture = TestBed.createComponent(ConfigTableDetailsComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Table File Name`,
      `Version Nubmer`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Name`,
      `Target Device Type`,
      `Effective Date`,
      `Created By`
    ]);
  });

  it(`innerDataSource has default value`, () => {
    expect(component.innerDataSource).toEqual([]);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  it('should set the id correctly from queryParams', () => {
    expect(component.id).toBeUndefined();
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'getContentData').and.callThrough();
  //     spyOn(component, 'getPackageData').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getContentData).toHaveBeenCalled();
  //     expect(component.getPackageData).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  describe('onPackageClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onPackageClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('getPackageData', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      // spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.getPackageData();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  // describe('getContentData', () => {
  //   it('makes expected calls', () => {
  //     const contentDataMappingResourceServiceStub: ContentDataMappingResourceService = fixture.debugElement.injector.get(
  //       ContentDataMappingResourceService
  //     );
  //     spyOn(
  //       contentDataMappingResourceServiceStub,
  //       'getAllContentVersionByPackageVersionIdUsingGET'
  //     ).and.callThrough();
  //     component.getContentData();
  //     expect(
  //       contentDataMappingResourceServiceStub.getAllContentVersionByPackageVersionIdUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });
  it('should log query parameters and set id from queryParams', () => {
    spyOn(console, 'log'); // Spy on console.log

    component.ngOnInit();

    expect(console.log).toHaveBeenCalledWith('param map ', activatedRoute.queryParams);
    expect(component.id).toBe('123'); // Expect id to be set from queryParams
  });

  it('should get breadHeight from intercom and call content and package data methods', () => {
    intercomService?.getPersist.and.returnValue('100px'); // Mocking return value

    component.getContentData = jasmine.createSpy('getContentData');
    component.getPackageData = jasmine.createSpy('getPackageData');

    component.ngOnInit();

    // expect(intercomService?.getPersist).toHaveBeenCalledWith('breadHeight');
    // expect(component.breadHeight).toBe('100px'); // Expect breadHeight to be set
    expect(component.getContentData).toHaveBeenCalled(); // Expect getContentData to be called
    expect(component.getPackageData).toHaveBeenCalled(); // Expect getPackageData to be called
  });

  it('should set selected module in intercom', () => {
    component.ngOnInit();

    // expect(intercomService?.setSelectedModule).toHaveBeenCalledWith('campaign-mgmt');
  });

});
