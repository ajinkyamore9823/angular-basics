import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatchCampaignDetailsScreenComponent } from './batch-campaign-details-screen.component';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib';

describe('BatchCampaignDetailsScreenComponent', () => {
  let component: BatchCampaignDetailsScreenComponent;
  let fixture: ComponentFixture<BatchCampaignDetailsScreenComponent>;
  beforeEach(() => {
    const manifestVersionResourceServiceStub = ()=> ({
      getAllContentVersionByManifestVersionIdUsingGET: ()=> ({subscribe: f=>f({})}),

    })
    const activatedRouteStub = () => ({
      snapshot : {paramMap: {get : (param) => ({})}}
    })
    const deviceUpdateResourceServicestub = () => ({})
    const intercomServiceStub = () => ({
      setPersist: (string, customerDetails) => ({}),
      getPersist: (key) => {
        switch (key) {
          case 'selectionCustomer': 
                return {customerId: 1,imageUrl:'url1', name:'cust1'};
        }
      },
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
    });
    const campaignRequestResourceServicestub = () => ({})
    TestBed.configureTestingModule({
      declarations: [ BatchCampaignDetailsScreenComponent ],
      providers : [
        {provide: ManifestVersionResourceService, useFactory: manifestVersionResourceServiceStub},
        Router,
        {provide: ActivatedRoute, useFactory: activatedRouteStub},
        {provide: DeviceUpdateResourceService, useFactory: deviceUpdateResourceServicestub},
        {provide: CampaignRequestResourceService, useFactory: campaignRequestResourceServicestub},
        {provide: IntercomService, useFactory: intercomServiceStub},

      ]
    })
    fixture = TestBed.createComponent(BatchCampaignDetailsScreenComponent);
    component = fixture.componentInstance;
  });

  // beforeEach(() => {
  //   fixture = TestBed.createComponent(BatchCampaignDetailsScreenComponent);
  //   component = fixture.componentInstance;
  //   fixture.detectChanges();
  // });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
