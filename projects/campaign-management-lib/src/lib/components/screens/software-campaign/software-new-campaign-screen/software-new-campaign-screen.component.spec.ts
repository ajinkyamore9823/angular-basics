import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { SoftwareNewCampaignScreenComponent } from './software-new-campaign-screen.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from 'common-lib';


describe('SoftwareNewCampaignScreenComponent', () => {
  let component: SoftwareNewCampaignScreenComponent;
  let fixture: ComponentFixture<SoftwareNewCampaignScreenComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareNewCampaignScreenComponent],
      imports : [MatDialogModule , RouterTestingModule , HttpClientTestingModule],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: IntercomService, useFactory: intercomServiceStub },DeviceGroupControllerService, PackageVersionResourceService, DeviceTypeControllerService , DeviceControllerService]
    });
    fixture = TestBed.createComponent(SoftwareNewCampaignScreenComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
