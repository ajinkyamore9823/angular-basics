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
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-new-campaign');

    component.onPrevClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-list');
  });

  it('should handle package operations', fakeAsync(() => {
    component.getPackageDetailsByManifestId(1);
    tick();
    expect(manifestService.getAllPackagesInManifestUsingGET).toHaveBeenCalledWith(1);

    component.getConfigPackageVersionsByManifest(1);
    tick();
    expect(manifestService.getAllContentVersionByManifestVersionIdUsingGET).toHaveBeenCalledWith(1);
  }));
  describe('onRowClick', () => {
    it('should log "hiiiiii"', () => {
      const logSpy = spyOn(console, 'log');
      component.onRowClick({});
      expect(logSpy).toHaveBeenCalledWith('hiiiiii');
    });
  });
  
  describe('downloadPackage', () => {
    it('should create a link, append it to the document, click it, and remove it', () => {
      const element = { DOWNLOAD: 'test-url' };
      const linkMock = { click: jasmine.createSpy('click') };
      spyOn(document, 'createElement').and.returnValue(linkMock as any);
      const appendSpy = spyOn(document.body, 'appendChild');
      const removeSpy = spyOn(document.body, 'removeChild');
  
      component.downloadPackage(element);
  
      expect(document.createElement).toHaveBeenCalledWith('a');
      // expect(linkMock.href).toBe('test-url');
      expect(appendSpy).toHaveBeenCalledWith(linkMock);
      expect(linkMock.click).toHaveBeenCalled();
      expect(removeSpy).toHaveBeenCalledWith(linkMock);
    });
  });
  
  describe('afterPageSelected', () => {
    it('should set CURR_PAGE to the selected page', () => {
      component.afterPageSelected(3);
      expect(component.CURR_PAGE).toBe(3);
    });
  });
  describe('afterTabSelected', () => {
    it('should set activeSlide to the selected label', () => {
      component.afterTabSelected('Test Label');
      expect(component.activeSlide).toBe('Test Label');
    });
  
    it('should not modify breadcrumb when label is "Campaign Devices"', () => {
      component.breadcrumb = 'Original Breadcrumb';
      component.afterTabSelected('Campaign Devices');
      expect(component.breadcrumb).toBe('Original Breadcrumb');
    });
  
    it('should not modify breadcrumb when label is not "Campaign Devices"', () => {
      component.breadcrumb = 'Original Breadcrumb';
      component.afterTabSelected('Other Label');
      expect(component.breadcrumb).toBe('Original Breadcrumb');
    });
  });
  
  describe('campaignDeviceRowClicked', () => {
    it('should call getSecondChildData with the event data id', () => {
      spyOn(component, 'getSecondChildData');
      const event = { element: { data: { id: 'test-id' } } };
      component.campaignDeviceRowClicked(event);
      expect(component.getSecondChildData).toHaveBeenCalledWith('test-id');
    });
  });
});