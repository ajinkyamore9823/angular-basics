import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { NewCampaignScreenComponent } from './new-campaign-screen.component';

xdescribe('NewCampaignScreenComponent', () => {
  let component: NewCampaignScreenComponent;
  let fixture: ComponentFixture<NewCampaignScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewCampaignScreenComponent],
      imports: [MatDialogModule, RouterTestingModule,HttpClientTestingModule],
      providers: [DeviceGroupControllerService, PackageVersionResourceService, DeviceTypeControllerService, DeviceControllerService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCampaignScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
