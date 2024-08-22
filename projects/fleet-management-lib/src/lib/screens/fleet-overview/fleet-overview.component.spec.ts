import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FleetOverviewComponent } from './fleet-overview.component';
import { MatDialog } from '@angular/material/dialog';
import { ChangeDetectorRef } from '@angular/core';
import { of, Subject } from 'rxjs';
import { CampaignDataResourceService, DeviceControllerService, FleetResourceService, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import { IQuickLinksData } from 'api-lib/model/iQuickLinksData';
import { TranslateModule } from '@ngx-translate/core';

class MockFleetResourceService {
  getAllFleetDetailsUsingGET() {
    return of([]);  // Mock response
  }
}

// Mock services
class MockCampaignDataResourceService {
  getCampaignSummaryGraphUsingGET() {
    return of([]);
  }
}

class MockDeviceControllerService {
  getDeviceListUsingGET() {
    return of([]);
  }
}

class MockUserResourceService {
  // Mock methods if necessary
}

class MockIntercomService {
  setSelectedModule() {}
  setPersist() {}
  getISub() {
    return new Subject();
  }
}

class MockMatDialog {
  open() {
    return {
      afterClosed: () => of(true)
    };
  }
}

describe('FleetOverviewComponent', () => {
  let component: FleetOverviewComponent;
  let fixture: ComponentFixture<FleetOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FleetOverviewComponent],
      imports: [
        TranslateModule.forRoot() // Import TranslateModule for testing
      ],
      providers: [
        { provide: CampaignDataResourceService, useClass: MockCampaignDataResourceService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: FleetResourceService, useClass: MockFleetResourceService },
        { provide: UserResourceService, useClass: MockUserResourceService },
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: MatDialog, useClass: MockMatDialog },
        ChangeDetectorRef
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FleetOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});