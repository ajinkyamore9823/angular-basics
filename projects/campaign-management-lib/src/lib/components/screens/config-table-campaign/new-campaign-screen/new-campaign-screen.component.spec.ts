import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { NewCampaignScreenComponent } from './new-campaign-screen.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { IntercomService } from 'common-lib';

describe('NewCampaignScreenComponent', () => {
  let component: NewCampaignScreenComponent;
  let fixture: ComponentFixture<NewCampaignScreenComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCampaignScreenComponent],
      imports : [MatDialogModule, RouterTestingModule , HttpClientTestingModule],
      providers: [DeviceTypeControllerService,DeviceControllerService,DeviceGroupControllerService,PackageVersionResourceService ,{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(NewCampaignScreenComponent);
    component = fixture.componentInstance;
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
