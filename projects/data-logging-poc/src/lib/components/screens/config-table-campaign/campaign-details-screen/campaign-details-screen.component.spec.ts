// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { Router } from '@angular/router';
// import { CampaignRequestResourceService } from 'api-lib-poc';
// import { DeviceUpdateResourceService } from 'api-lib-poc';
// import { ManifestVersionResourceService } from 'api-lib-poc';
// import { IntercomService } from 'common-lib';
// import { CampaignDetailsScreenComponent } from './campaign-details-screen.component';
// import { of } from 'rxjs';

// describe('CampaignDetailsScreenComponent', () => {
//   let component: CampaignDetailsScreenComponent;
//   let fixture: ComponentFixture<CampaignDetailsScreenComponent>;
//   let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;

//   beforeEach(() => {
//     mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['getAllCampaignReqWithFilterUsingPOST']);

//     const activatedRouteStub = () => ({
//       snapshot: { paramMap: { get: () => ({}) } }
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
//     const campaignRequestResourceServiceStub = () => ({
//       getAllCampaignReqWithFilterUsingPOST: (arg, number, number1) => ({
//         subscribe: f => f({})
//       })
//     });
//     const deviceUpdateResourceServiceStub = () => ({
//       getDeviceSummaryByCampaignIdUsingGET: arg => ({ subscribe: f => f({}) }),
//       getDeviceCampaignsByCampaignIdUsingGET: id => ({ subscribe: f => f({}) })
//     });
//     const manifestVersionResourceServiceStub = () => ({
//       getAllContentVersionByManifestVersionIdUsingGET: manifestVersionId => ({
//         subscribe: f => f({})
//       }),
//       getAllPackagesInManifestUsingGET: id => ({ subscribe: f => f({}) })
//     });
//     const intercomServiceStub = () => ({
//       setSelectedModule: string => ({}),
//       getPersist: string => ({})
//     });
//     TestBed.configureTestingModule({
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [CampaignDetailsScreenComponent],
//       providers: [
//         { provide: ActivatedRoute, useFactory: activatedRouteStub },
//         { provide: Router, useFactory: routerStub },
//         {
//           provide: CampaignRequestResourceService,
//           useFactory: campaignRequestResourceServiceStub
//         },
//         {
//           provide: DeviceUpdateResourceService,
//           useFactory: deviceUpdateResourceServiceStub
//         },
//         {
//           provide: ManifestVersionResourceService,
//           useFactory: manifestVersionResourceServiceStub
//         },
//         { provide: IntercomService, useFactory: intercomServiceStub }
//       ]
//     });
//     fixture = TestBed.createComponent(CampaignDetailsScreenComponent);
//     component = fixture.componentInstance;
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`campaignDetails has default value`, () => {
//     expect(component.campaignDetails).toEqual([]);
//   });

//   it(`campaignDevices has default value`, () => {
//     expect(component.campaignDevices).toEqual([]);
//   });

//   it(`PAGES has default value`, () => {
//     expect(component.PAGES).toEqual(1);
//   });

//   it(`PER_PAGE has default value`, () => {
//     expect(component.PER_PAGE).toEqual(5);
//   });

//   it(`CURR_PAGE has default value`, () => {
//     expect(component.CURR_PAGE).toEqual(1);
//   });

//   it(`breadcrumb has default value`, () => {
//     expect(component.breadcrumb).toEqual(
//       `Configuration Tables Campaign Management > Campaign > Campaign Devices`
//     );
//   });

//   it(`inprogressDevices has default value`, () => {
//     expect(component.inprogressDevices).toEqual(0);
//   });

//   it(`failedDevices has default value`, () => {
//     expect(component.failedDevices).toEqual(0);
//   });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceUpdateResourceServiceStub: DeviceUpdateResourceService = fixture.debugElement.injector.get(
//   //       DeviceUpdateResourceService
//   //     );
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(component, 'getAllCampaigns').and.callThrough();
//   //     spyOn(
//   //       deviceUpdateResourceServiceStub,
//   //       'getDeviceSummaryByCampaignIdUsingGET'
//   //     ).and.callThrough();
//   //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     component.ngOnInit();
//   //     expect(component.getAllCampaigns).toHaveBeenCalled();
//   //     expect(
//   //       deviceUpdateResourceServiceStub.getDeviceSummaryByCampaignIdUsingGET
//   //     ).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('getAllCampaigns', () => {
//   //   it('makes expected calls', () => {
//   //     const campaignRequestResourceServiceStub: CampaignRequestResourceService = fixture.debugElement.injector.get(
//   //       CampaignRequestResourceService
//   //     );
//   //     spyOn(component, 'getCampaignDevices').and.callThrough();
//   //     spyOn(component, 'getConfigPackageVersionsByManifest').and.callThrough();
//   //     spyOn(component, 'getPackageDetailsByManifestId').and.callThrough();
//   //     spyOn(
//   //       campaignRequestResourceServiceStub,
//   //       'getAllCampaignReqWithFilterUsingPOST'
//   //     ).and.callThrough();
//   //     component.getAllCampaigns();
//   //     expect(component.getCampaignDevices).toHaveBeenCalled();
//   //     expect(component.getConfigPackageVersionsByManifest).toHaveBeenCalled();
//   //     expect(component.getPackageDetailsByManifestId).toHaveBeenCalled();
//   //     expect(
//   //       campaignRequestResourceServiceStub.getAllCampaignReqWithFilterUsingPOST
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   describe('onPrevClick', () => {
//     it('makes expected calls', () => {
//       const routerStub: Router = fixture.debugElement.injector.get(Router);
//       spyOn(routerStub, 'navigateByUrl').and.callThrough();
//       component.onPrevClick();
//       expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     });
//   });

//   it('onNewCampaignClicked', () => {
//     spyOn(component, 'onNewCampaignClicked').and.callThrough();
//     component.onNewCampaignClicked();
//     expect(component.onNewCampaignClicked).toBeTruthy();
//   });

//   it('afterTabSelected', () => {
//     spyOn(component, 'afterTabSelected').and.callThrough();
//     component.afterTabSelected('');
//     expect(component.afterTabSelected).toBeTruthy();
//   });

//   // it('campaignDeviceRowClicked', () => {
//   //   spyOn(component, 'campaignDeviceRowClicked').and.callThrough();
//   //   component.campaignDeviceRowClicked('');
//   //   expect(component.campaignDeviceRowClicked).toBeTruthy();
//   // });

//   it('afterPageSelected', () => {
//     spyOn(component, 'afterPageSelected').and.callThrough();
//     component.afterPageSelected('');
//     expect(component.afterPageSelected).toBeTruthy();
//   });

//   it('onPrevClick', () => {
//     spyOn(component, 'onPrevClick').and.callThrough();
//     component.onPrevClick();
//     expect(component.onPrevClick).toBeTruthy();
//   });

//   it('should fetch package version details by manifest id and update packageDetails', () => {
//     // Arrange
//     const manifestId = 123; // Replace with an appropriate manifest ID
//     const mockPackageDetails = { /* Replace with a mock package details object to be returned by the service */ };
//     component.getPackageDetailsByManifestId(manifestId);

//   });

// });
