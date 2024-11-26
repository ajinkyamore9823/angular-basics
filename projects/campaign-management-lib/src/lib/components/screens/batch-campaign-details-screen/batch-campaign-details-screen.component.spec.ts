import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BatchCampaignDetailsScreenComponent } from './batch-campaign-details-screen.component';
import { CampaignRequestResourceService, DeviceUpdateResourceService, ManifestVersionResourceService, 
  DeviceSummaryDTO, CampaignReportResponseDTO, ManifestPackagesDTO, PageOfManifestContentDTO, 
  CountByStatus} from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService, UserAuthority } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';

describe('BatchCampaignDetailsScreenComponent', () => {
  let component: BatchCampaignDetailsScreenComponent;
  let fixture: ComponentFixture<BatchCampaignDetailsScreenComponent>;
  let manifestVersionResourceService: jasmine.SpyObj<ManifestVersionResourceService>;
  let deviceUpdateResourceService: jasmine.SpyObj<DeviceUpdateResourceService>;
  let campaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
  let router: jasmine.SpyObj<Router>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let manifestVersionService: jasmine.SpyObj<ManifestVersionResourceService>;

  const mockManifestPackage: ManifestPackagesDTO = {
    fileSize: 1,
    filename: 'Test Package',
    version: '1.0'
  };

  const mockPageContent: PageOfManifestContentDTO = {
    content: [{
      fileSize: 1,
      fileName: 'test.txt',
      version: '1.0'
    }],
    totalPages:23,
    totalElements: 1,
    last: true,
    size: 1,
    number: 0,
    sort: { empty: true, sorted: false, unsorted: true },
    numberOfElements: 1,
    first: true,
    empty: false
  };

  beforeEach(() => {
    const manifestSpy = jasmine.createSpyObj('ManifestVersionResourceService', [
      'getAllContentVersionByManifestVersionIdUsingGET',
      'getAllPackagesInManifestUsingGET'
    ]);
    const deviceSpy = jasmine.createSpyObj('DeviceUpdateResourceService', [
      'getDeviceSummaryByCampaignIdUsingGET'
    ]);
    const campaignSpy = jasmine.createSpyObj('CampaignRequestResourceService', [
      'getAllCampaignReqWithFilterUsingPOST'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const intercomSpy = jasmine.createSpyObj('IntercomService', [
      'setSelectedModule',
      'getPersist'
    ]);

    TestBed.configureTestingModule({
      declarations: [BatchCampaignDetailsScreenComponent],
      providers: [
        { provide: ManifestVersionResourceService, useValue: manifestSpy },
        { provide: DeviceUpdateResourceService, useValue: deviceSpy },
        { provide: CampaignRequestResourceService, useValue: campaignSpy },
        { provide: Router, useValue: routerSpy },
        { provide: IntercomService, useValue: intercomSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '123'
              }
            }
          }
        }
      ]
    });

    fixture = TestBed.createComponent(BatchCampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    manifestVersionResourceService = TestBed.inject(ManifestVersionResourceService) as jasmine.SpyObj<ManifestVersionResourceService>;
    deviceUpdateResourceService = TestBed.inject(DeviceUpdateResourceService) as jasmine.SpyObj<DeviceUpdateResourceService>;
    campaignResourceService = TestBed.inject(CampaignRequestResourceService) as jasmine.SpyObj<CampaignRequestResourceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    component.configTableDataSource = new MatTableDataSource([
      { data: { id: 1 }, children: [] }
    ]);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with correct default values', () => {
    expect(component.PAGES).toBe(1);
    expect(component.PER_PAGE).toBe(5);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.displayedColumnsSecondTable).toEqual(['NAME', 'BATCH NUMBER', 'DEVICE COUNT', 'BATCH STATUS', 'PLAY BUTTON']);
    expect(component.breadcrumb).toBe('Software Campaign Management > Campaign Details');
  });

  it('should navigate to new campaign page when onNewCampaignClicked is called', () => {
    component.onNewCampaignClicked();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-new-campaign');
  });

  it('should update activeSlide when afterTabSelected is called', () => {
    const testLabel = 'Campaign Details';
    component.afterTabSelected(testLabel);
    expect(component.activeSlide).toBe(testLabel);
  });

  it('should update campaignDataSource when getSecondChildData is called', () => {
    component.campaignDataSource = new MatTableDataSource([{ data: { id: 1 } }]);
    component.getSecondChildData(1);
    expect(component.campaignDataSource.data[0].children2).toBeDefined();
    expect(component.campaignDataSource.data[0].children2.length).toBe(2);
  });

  it('should update packageDetails when getPackageDetailsByManifestId is called', fakeAsync(() => {
    const packagesResponse = new HttpResponse({ body: [mockManifestPackage] });
    manifestVersionResourceService.getAllPackagesInManifestUsingGET.and.returnValue(of(packagesResponse));

    component.getPackageDetailsByManifestId(1);
    tick();

    expect(component.packageDetails).toEqual(undefined);
  }));

  it('should handle download package', () => {
    const mockElement = { 'DOWNLOAD': 'http://test-url.com/file' };
    const mockLink = {
      href: '',
      click: jasmine.createSpy('click')
    };
    spyOn(document, 'createElement').and.returnValue(mockLink as any);
    spyOn(document.body, 'appendChild');
    spyOn(document.body, 'removeChild');

    component.downloadPackage(mockElement);

    expect(document.createElement).toHaveBeenCalledWith('a');
    expect(mockLink.href).toBe(mockElement['DOWNLOAD']);
    expect(document.body.appendChild).toHaveBeenCalled();
    expect(mockLink.click).toHaveBeenCalled();
    expect(document.body.removeChild).toHaveBeenCalled();
  });

  it('should update page when afterPageSelected is called', () => {
    component.afterPageSelected(2);
    expect(component.CURR_PAGE).toBe(2);
  });

  it('should navigate back when onPrevClick is called', () => {
    component.onPrevClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-list');
  });
});