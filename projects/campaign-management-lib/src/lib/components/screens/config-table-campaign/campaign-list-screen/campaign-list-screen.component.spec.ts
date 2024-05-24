import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { CampaignRequestResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { CampaignListScreenComponent } from './campaign-list-screen.component';
import { of } from 'rxjs';

describe('CampaignListScreenComponent', () => {
  let component: CampaignListScreenComponent;
  let fixture: ComponentFixture<CampaignListScreenComponent>;
  let router: Router;
  let packageVersionResourceService: jasmine.SpyObj<PackageVersionResourceService>;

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
    router = TestBed.inject(Router);
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
  // });

  // it(`campaignDetails has default value`, () => {
  //   expect(component.campaignDetails).toEqual([]);
  // });

  // it(`packageDetails has default value`, () => {
  //   expect(component.packageDetails).toEqual([]);
  // });

  // // it(`campaignDevices has default value`, () => {
  // //   expect(component.campaignDevices).toEqual([]);
  // // });

  // it(`breadcrumb has default value`, () => {
  //   expect(component.breadcrumb).toEqual(
  //     `Configuration Tables Campaign Management > Packages`
  //   );
  // });

  // it(`PAGES has default value`, () => {
  //   expect(component.PAGES).toEqual(1);
  // });

  // it(`PER_PAGE has default value`, () => {
  //   expect(component.PER_PAGE).toEqual(10);
  // });

  // it(`CURR_PAGE has default value`, () => {
  //   expect(component.CURR_PAGE).toEqual(1);
  // });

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

  // describe('onNewCampaignClicked', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     component.onNewCampaignClicked();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //   });
  // });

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

  // it('should set activeSlide to "Campaign" and call getAllCampaigns', () => {
  //   // Arrange
  //   const label = 'Campaign';
  //   const getAllCampaignsSpy = spyOn(component, 'getAllCampaigns');

  //   // Act
  //   component.afterTabSelected(label);

  //   // Assert
  //   expect(component.activeSlide).toEqual('Campaign');
  //   expect(getAllCampaignsSpy).toHaveBeenCalled();
  //   expect(component.breadcrumb).toEqual('Configuration Tables Campaign Management > Campaign');
  // });

  // it('should set activeSlide to a different label and update breadcrumb', () => {
  //   // Arrange
  //   const label = 'SomeOtherLabel';
  //   const getAllCampaignsSpy = spyOn(component, 'getAllCampaigns');

  //   // Act
  //   component.afterTabSelected(label);

  //   // Assert
  //   expect(component.activeSlide).toEqual('SomeOtherLabel');
  //   expect(getAllCampaignsSpy).not.toHaveBeenCalled();
  //   expect(component.breadcrumb).toEqual('Configuration Tables Campaign Management > Campaign');
  // });

  // it('should navigate to campaign details page with correct URL', () => {
  //   // Arrange
  //   const event = {
  //     element: {
  //       data: { id: 123 }, // Replace with the actual data structure of your event
  //     },
  //   };
  //   const navigateByUrlSpy = spyOn(router, 'navigateByUrl').and.stub();

  //   // Act
  //   component.campaignRowClicked(event);

  //   // Assert
  //   expect(navigateByUrlSpy).toHaveBeenCalledWith('/screens/campaign-management/details/123');
  // });

  // it('should update campaignDataSource', () => {
  //   // Arrange
  //   const event = {
  //     element: {
  //       data: { id: 123 }, // Replace with the actual data structure of your event
  //     },
  //   };
  //   const campaignDataSourceSpy = spyOnProperty(component.campaignDataSource, 'data', 'set').and.callThrough();

  //   // Act
  //   component.campaignRowClicked(event);

  //   // Assert
  //   expect(campaignDataSourceSpy).toHaveBeenCalled();
  // });

  // it('should set the current page to the selected page', () => {
  //   // Arrange
  //   const selectedPage = 5;

  //   // Act
  //   component.afterPageSelected(selectedPage);

  //   // Assert
  //   expect(component.CURR_PAGE).toEqual(selectedPage);
  // });

  // it('should filter campaign data when text is provided for type "campaign"', () => {
  //   // Arrange
  //   component.campaignDetails = [
  //     { "NAME": "Campaign 1", /* Add other properties as needed */ },
  //     { "NAME": "Campaign 2", /* Add other properties as needed */ },
  //     { "NAME": "Campaign 3", /* Add other properties as needed */ },
  //   ];

  //   // Act
  //   component.updateSearchModel('camp', 'campaign');

  //   // Assert
  //   // expect(component.filteredCampaignDataSource).toEqual([
  //   //   { "NAME": "Campaign 1", /* Add other properties as needed */ },
  //   //   { "NAME": "Campaign 2", /* Add other properties as needed */ },
  //   // ]);
  // });

  // it('should filter package data when text is provided for type "package"', () => {
  //   // Arrange
  //   component.packageDetails = [
  //     { "NAME": "Package 1", /* Add other properties as needed */ },
  //     { "NAME": "Package 2", /* Add other properties as needed */ },
  //     { "NAME": "Package 3", /* Add other properties as needed */ },
  //   ];

  //   // Act
  //   component.updateSearchModel('pack', 'package');

  //   // Assert
  //   // expect(component.filteredPackageDataSource).toEqual([
  //   //   { "NAME": "Package 1", /* Add other properties as needed */ },
  //   // ]);
  // });

  // it('should set filteredCampaignDataSource to undefined when no text is provided for type "campaign"', () => {
  //   // Arrange
  //   component.filteredCampaignDataSource = [
  //     { "NAME": "Campaign 1", /* Add other properties as needed */ },
  //     { "NAME": "Campaign 2", /* Add other properties as needed */ },
  //   ];

  //   // Act
  //   component.updateSearchModel('', 'campaign');

  //   // Assert
  //   expect(component.filteredCampaignDataSource).toBeUndefined();
  // });

  // it('should set filteredPackageDataSource to undefined when no text is provided for type "package"', () => {
  //   // Arrange
  //   component.filteredPackageDataSource = [
  //     { "NAME": "Package 1", /* Add other properties as needed */ },
  //     { "NAME": "Package 2", /* Add other properties as needed */ },
  //   ];

  //   // Act
  //   component.updateSearchModel('', 'package');

  //   // Assert
  //   expect(component.filteredPackageDataSource).toBeUndefined();
  // });

});
