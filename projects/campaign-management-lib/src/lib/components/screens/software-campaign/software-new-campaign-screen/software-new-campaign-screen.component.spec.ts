import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { SoftwareNewCampaignScreenComponent } from './software-new-campaign-screen.component';

xdescribe('SoftwareNewCampaignScreenComponent', () => {
  let component: SoftwareNewCampaignScreenComponent;
  let fixture: ComponentFixture<SoftwareNewCampaignScreenComponent>;

  beforeEach(async () => {
      await TestBed.configureTestingModule({
      declarations: [SoftwareNewCampaignScreenComponent],
      imports: [MatDialogModule, RouterTestingModule, HttpClientTestingModule],
        providers: [DeviceGroupControllerService, PackageVersionResourceService, DeviceTypeControllerService,DeviceControllerService
          ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareNewCampaignScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
