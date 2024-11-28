import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BatchCampaignDetailsScreenComponent } from './batch-campaign-details-screen.component';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService, DeviceSummaryDTO } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';

describe('BatchCampaignDetailsScreenComponent', () => {
  let component: BatchCampaignDetailsScreenComponent;
  let router: Router;
  let deviceUpdateService: DeviceUpdateResourceService;
  let campaignService: CampaignRequestResourceService;
  let intercomService: IntercomService;
  let manifestService: ManifestVersionResourceService;

  beforeEach(() => {
    router = {
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    } as any;

    const deviceSummaryResponse = {
      countByStatus: [
        { status: 'MANIFEST_DOWNLOADED', deviceCount: 5 },
        { status: 'UPDATE_AVAILABLE', deviceCount: 3 },
        { status: 'UPDATE_FAILED', deviceCount: 2 }
      ]
    };

    deviceUpdateService = {
      getDeviceSummaryByCampaignIdUsingGET: jasmine.createSpy('getDeviceSummaryByCampaignIdUsingGET')
        .and.returnValue(of(deviceSummaryResponse))
    } as any;

    const campaignData = [{
      campaignId: 123,
      title: 'Test Campaign',
      description: 'Test Description',
      targetType: 'Test Type',
      count: 10,
      status: 'Active',
      createdBy: 'Test User',
      createdOn: '2024-01-01',
      activationTime: '2024-01-01',
      manifestVersionId: 1
    }];

    campaignService = {
      getAllCampaignReqWithFilterUsingPOST: jasmine.createSpy('getAllCampaignReqWithFilterUsingPOST')
        .and.returnValue(of(campaignData))
    } as any;

    intercomService = {
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: '123' })
    } as any;

    manifestService = {
      getAllContentVersionByManifestVersionIdUsingGET: jasmine.createSpy('getAllContentVersionByManifestVersionIdUsingGET')
        .and.returnValue(of({ content: [] })),
      getAllPackagesInManifestUsingGET: jasmine.createSpy('getAllPackagesInManifestUsingGET')
        .and.returnValue(of([{ id: 1 }]))
    } as any;

    (window as any).bigInt = (val: number) => ({ value: val.toString() });

    component = new BatchCampaignDetailsScreenComponent(
      manifestService,
      router,
      { snapshot: { paramMap: { get: () => '123' } } } as any,
      deviceUpdateService,
      campaignService,
      intercomService
    );
  });

  it('should initialize and handle device summary data', fakeAsync(() => {
    component.ngOnInit();
    tick();

    expect(component.inprogressDevices).toBe(8);
    expect(component.failedDevices).toBe(2);
    expect(intercomService.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
  }));

  it('should handle campaign data correctly', fakeAsync(() => {
    component.ngOnInit();
    tick();

    expect(component.campaignDataSource.data.length).toBeGreaterThan(0);
    expect(campaignService.getAllCampaignReqWithFilterUsingPOST).toHaveBeenCalled();
  }));

  it('should handle UI navigation', () => {
    component.onNewCampaignClicked();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-new-campaign');

    component.onPrevClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-list');
  });

  it('should handle package operations', fakeAsync(() => {
    component.getPackageDetailsByManifestId(1);
    tick();
    expect(manifestService.getAllPackagesInManifestUsingGET).toHaveBeenCalledWith(1);

    component.getConfigPackageVersionsByManifest(1);
    tick();
    expect(manifestService.getAllContentVersionByManifestVersionIdUsingGET).toHaveBeenCalledWith(1);
  }));
});