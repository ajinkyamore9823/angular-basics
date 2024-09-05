import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ConfigTableViewComponent } from './config-table-view.component';
import { of, throwError, BehaviorSubject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService, Sort } from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Renderer2 } from '@angular/core';
import { ActiveFaultsDTO, HierarchyDTO, DeviceFilterDTO, PageOfDeviceFilterDTO, PackageVersionNewResponseDTO, PageOfPackageVersionNewResponseDTO } from 'api-lib';

describe('ConfigTableViewComponent', () => {
  let component: ConfigTableViewComponent;
  let fixture: ComponentFixture<ConfigTableViewComponent>;
  let router: Router;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let packageService: jasmine.SpyObj<PackageVersionResourceService>;
  let deviceControllerService: jasmine.SpyObj<DeviceControllerService>;
  let fileUploadRequestService: jasmine.SpyObj<FileUploadRequestResourceService>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let renderer: jasmine.SpyObj<Renderer2>;

  beforeEach(async () => {
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['getISub', 'setPersist', 'getPersist', 'showToaster', 'setSelectedModule']);
    const packageServiceSpy = jasmine.createSpyObj('PackageVersionResourceService', ['getPackageVersionBySearchCriteriaUsingPOST', 'updatePackageVersionUsingPUT']);
    const deviceControllerServiceSpy = jasmine.createSpyObj('DeviceControllerService', ['getDevicesWithPkgVersionIdUsingGET']);
    const fileUploadRequestServiceSpy = jasmine.createSpyObj('FileUploadRequestResourceService', ['downloadPackageUsingGET']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const rendererSpy = jasmine.createSpyObj('Renderer2', ['createElement']);

    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        TranslateModule.forRoot(),
        MatSnackBarModule
      ],
      declarations: [ ConfigTableViewComponent ],
      providers: [
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: PackageVersionResourceService, useValue: packageServiceSpy },
        { provide: DeviceControllerService, useValue: deviceControllerServiceSpy },
        { provide: FileUploadRequestResourceService, useValue: fileUploadRequestServiceSpy },
        { provide: TranslateService, useValue: translateServiceSpy },
        { provide: Renderer2, useValue: rendererSpy },
        ErrorHandlingService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigTableViewComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    packageService = TestBed.inject(PackageVersionResourceService) as jasmine.SpyObj<PackageVersionResourceService>;
    deviceControllerService = TestBed.inject(DeviceControllerService) as jasmine.SpyObj<DeviceControllerService>;
    fileUploadRequestService = TestBed.inject(FileUploadRequestResourceService) as jasmine.SpyObj<FileUploadRequestResourceService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    renderer = TestBed.inject(Renderer2) as jasmine.SpyObj<Renderer2>;

    // Setup default spy return values
    intercomService.getISub.and.returnValue(new BehaviorSubject({ customerId: '12345' }));
    translateService.instant.and.returnValue('Translated Message');
    packageService.getPackageVersionBySearchCriteriaUsingPOST.and.returnValue(of(new HttpResponse({ body: { content: [] } })));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to upload-table-package on onPackageClicked', () => {
    const navigateSpy = spyOn(router, 'navigateByUrl');
    component.onPackageClicked();
    expect(navigateSpy).toHaveBeenCalledWith('/screens/campaign-management/upload-table-package');
  });

  it('should set show property correctly in showCalender', () => {
    const element = { Id: 123 };
    component.selectedRow = element;
    component.showCalender(element);
    expect(component.show).toBe(123);

    component.selectedRow = null;
    component.showCalender(element);
    expect(component.show).toBe(0);
  });

  it('should unsubscribe on ngOnDestroy', () => {
    const unsubscribeSpy = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    component['selectedCustomerSubscription'] = unsubscribeSpy;
    component.ngOnDestroy();
    expect(unsubscribeSpy.unsubscribe).toHaveBeenCalled();
  });

  it('should initialize correctly on ngOnInit', () => {
    const setSelectedModuleSpy = intercomService.setSelectedModule;
    const getPersistSpy = intercomService.getPersist;
    const getPackageDataSpy = spyOn(component, 'getPackageData');

    component.ngOnInit();

    expect(intercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(setSelectedModuleSpy).toHaveBeenCalledWith('campaign-mgmt');
    expect(getPersistSpy).toHaveBeenCalledWith('breadHeight');
    expect(getPackageDataSpy).toHaveBeenCalled();
  });

  it('should update CURR_PAGE in afterPageSelected', () => {
    const consoleSpy = spyOn(console, 'log');
    component.afterPageSelected(5);
    expect(component.CURR_PAGE).toBe(5);
    expect(consoleSpy).toHaveBeenCalledWith(5);
  });

  it('should show toaster in onAddToCampaignClicked', () => {
    component.onAddToCampaignClicked();
    expect(translateService.instant).toHaveBeenCalledWith(component.THANK_YOU);
    expect(intercomService.showToaster).toHaveBeenCalledWith(' ', 'Translated Message', jasmine.any(String));
  });

  it('should handle row click correctly', () => {
    const element = { Id: 123, Name: 'Test Package' };
    const navigateSpy = spyOn(router, 'navigateByUrl');
    component.onRowClicked(element);
    expect(intercomService.setPersist).toHaveBeenCalledWith('selectedPackage', element);
    expect(navigateSpy).toHaveBeenCalledWith('/screens/campaign-management/config-table-details?id=123');
  });

  it('should set and clear selectedRow on mouse enter and leave', () => {
    const row = { id: 1 };
    component.mouseEnter(row);
    expect(component.selectedRow).toBe(row);
    component.mouseLeave(row);
    expect(component.selectedRow).toBeNull();
  });
  

});