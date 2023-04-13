import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { CampaignRequestResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { CampaignListScreenComponent } from './campaign-list-screen.component';

describe('CampaignListScreenComponent', () => {
  let component: CampaignListScreenComponent;
  let fixture: ComponentFixture<CampaignListScreenComponent>;

  beforeEach(() => {
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const campaignRequestResourceServiceStub = () => ({
      getAllCampaignReqWithFilterUsingPOST: (arg, number, number1) => ({
        subscribe: f => f({})
      })
    });
    const packageVersionResourceServiceStub = () => ({
      getPackageVersionBySearchCriteriaUsingPOST: (arg, number, number1) => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setSelectedModule: string => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CampaignListScreenComponent],
      providers: [
        { provide: Router, useFactory: routerStub },
        {
          provide: CampaignRequestResourceService,
          useFactory: campaignRequestResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CampaignListScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`campaignDetails has default value`, () => {
    expect(component.campaignDetails).toEqual([]);
  });

  it(`packageDetails has default value`, () => {
    expect(component.packageDetails).toEqual([]);
  });

  // it(`campaignDevices has default value`, () => {
  //   expect(component.campaignDevices).toEqual([]);
  // });

  it(`breadcrumb has default value`, () => {
    expect(component.breadcrumb).toEqual(
      `Configuration Tables Campaign Management > Packages`
    );
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(10);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'getAllCampaigns').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getAllCampaigns).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  describe('onNewCampaignClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onNewCampaignClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  // describe('getAllCampaigns', () => {
  //   it('makes expected calls', () => {
  //     const campaignRequestResourceServiceStub: CampaignRequestResourceService = fixture.debugElement.injector.get(
  //       CampaignRequestResourceService
  //     );
  //     spyOn(
  //       campaignRequestResourceServiceStub,
  //       'getAllCampaignReqWithFilterUsingPOST'
  //     ).and.callThrough();
  //     component.getAllCampaigns();
  //     expect(
  //       campaignRequestResourceServiceStub.getAllCampaignReqWithFilterUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('getAllPackages', () => {
  //   it('makes expected calls', () => {
  //     const packageVersionResourceServiceStub: PackageVersionResourceService = fixture.debugElement.injector.get(
  //       PackageVersionResourceService
  //     );
  //     spyOn(
  //       packageVersionResourceServiceStub,
  //       'getPackageVersionBySearchCriteriaUsingPOST'
  //     ).and.callThrough();
  //     component.getAllPackages();
  //     expect(
  //       packageVersionResourceServiceStub.getPackageVersionBySearchCriteriaUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });
});
