import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { PackageDataResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackagesDetailsComponent } from './packages-details.component';

describe('PackagesDetailsComponent', () => {
  let component: PackagesDetailsComponent;
  let fixture: ComponentFixture<PackagesDetailsComponent>;

  beforeEach(() => {
    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => ({}) } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const packageDataResourceServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({ Name: {}, Description: {} })
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: id => ({
        subscribe: f => f({})
      })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [PackagesDetailsComponent],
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
        }
      ]
    });
    fixture = TestBed.createComponent(PackagesDetailsComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Component File Name`,
      `Version No.`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Name`,
      `Description`,
      `Target Device`,
      `Effective Date`,
      `Upload Information`
    ]);
  });

  it(`innerDataSource has default value`, () => {
    expect(component.innerDataSource).toEqual([]);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'getContentData').and.callThrough();
  //     spyOn(component, 'getPackageData').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getContentData).toHaveBeenCalled();
  //     expect(component.getPackageData).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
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
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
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
});
