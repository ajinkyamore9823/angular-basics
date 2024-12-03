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
import { UpdatePackageVersionRespDTO } from 'api-lib';
import { ActiveFaultsDTO, HierarchyDTO, DeviceFilterDTO, PageOfDeviceFilterDTO, PackageVersionNewResponseDTO, PageOfPackageVersionNewResponseDTO } from 'api-lib';
import { Undefined } from '@microsoft/applicationinsights-core-js';

describe('ConfigTableViewComponent', () => {
  let component: ConfigTableViewComponent;
  let fixture: ComponentFixture<ConfigTableViewComponent>;
  let router: Router;
  let intercomService: jasmine.SpyObj<IntercomService>;
  // let packageService: jasmine.SpyObj<PackageVersionResourceService>;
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
    // packageService.getPackageVersionBySearchCriteriaUsingPOST.and.returnValue(of(new HttpResponse({ body: { content: [] } })));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to upload-table-package on onPackageClicked', () => {
    const navigateSpy = spyOn(router, 'navigateByUrl');
    component.onPackageClicked();
    expect(navigateSpy).toHaveBeenCalledWith('/screens/remote-software-management/upload-table-package');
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
    expect(navigateSpy).toHaveBeenCalledWith('/screens/remote-software-management/config-table-details?id=123');
  });

  it('should set and clear selectedRow on mouse enter and leave', () => {
    const row = { id: 1 };
    component.mouseEnter(row);
    expect(component.selectedRow).toBe(row);
    component.mouseLeave(row);
    expect(component.selectedRow).toBeNull();
  });

  it('should update package version with new activation date', fakeAsync(() => {
    const mockEvent = '2023-09-10T10:00:00Z';
    component.selectedRow = { Id: 1, Description: 'Test Description' };
    const mockResponse: UpdatePackageVersionRespDTO = { 
      description: 'Updated Description',
      updatedOn: new Date('2023-09-10T10:00:00Z')
    };
    packageService.updatePackageVersionUsingPUT.and.returnValue(of(new HttpResponse<UpdatePackageVersionRespDTO>({ body: mockResponse })));
    spyOn(component, 'getPackageData');

    component.afterDateSelected(mockEvent);
    tick();

    expect(packageService.updatePackageVersionUsingPUT).toHaveBeenCalledWith({
      activationTime: mockEvent,
      description: 'Test Description',
      packageVersionId: 1
    });
    expect(intercomService.showToaster).toHaveBeenCalledWith(jasmine.any(String), jasmine.any(String), jasmine.any(String));
    expect(component.show).toBe(0);
    expect(component.getPackageData).toHaveBeenCalled();
  }));

  it('should handle error when downloading package', fakeAsync(() => {
    const mockFile = { data: { packageVersionId: 1 } };
    fileUploadRequestService.downloadPackageUsingGET.and.returnValue(throwError(() => new Error('Download failed')));
  
    component.downloadPackage(mockFile);
    tick();
  
    expect(intercomService.showToaster).toHaveBeenCalledWith(jasmine.any(String), jasmine.any(String), jasmine.any(String));
  }));

  it('should get devices with package version ID', fakeAsync(() => {
    const mockElement = { Name: 'Test Package', data: { packageVersionId: 1 } };
    const mockDevices: PageOfDeviceFilterDTO = {
      content: [{ id: 'device1' } as DeviceFilterDTO, { id: 'device2' } as DeviceFilterDTO],
      totalElements: 2,
      size: 10,
      number: 0
    };
    intercomService.getPersist.and.returnValue({ customerId: 'customer1' });
    deviceControllerService.getDevicesWithPkgVersionIdUsingGET.and.returnValue(of(new HttpResponse<PageOfDeviceFilterDTO>({ body: mockDevices })));

    component.getDevicesWithPkgVersionId(mockElement);
    tick();

    expect(component.packageName).toBe('Test Package');
    expect(component.deviceData).toEqual(undefined);
    expect(deviceControllerService.getDevicesWithPkgVersionIdUsingGET).toHaveBeenCalledWith('customer1', 1);
  }));
  it('should download package', fakeAsync(() => {
    const mockFile = { data: { packageVersionId: 1 } };
    const mockResponse = { body: JSON.stringify({ downloadUrl: 'http://example.com/download' }) };
    fileUploadRequestService.downloadPackageUsingGET.and.returnValue(of(new HttpResponse(mockResponse)));
    spyOn(window, 'open');

    component.downloadPackage(mockFile);
    tick();

    expect(fileUploadRequestService.downloadPackageUsingGET).toHaveBeenCalledWith(1);
    expect(window.open).toHaveBeenCalledWith( undefined, '_blank');
  }));
  

  it('should sort data correctly when property is DATE', () => {
    component.dataSource1 = [
      { DATE: '2023-01-01T00:00:00Z' },
      { DATE: '2023-01-03T00:00:00Z' },
      { DATE: '2023-01-02T00:00:00Z' }
    ];
    component.isDesc = false;

    spyOn(PaginationComponent, 'processPages').and.returnValue([['mockedPage']]);

    component.sort('DATE');

    expect(component.isDesc).toBe(true);
    expect(component.dataSource1).toEqual([
      { DATE: '2023-01-01T00:00:00Z' },
      { DATE: '2023-01-02T00:00:00Z' },
      { DATE: '2023-01-03T00:00:00Z' }
    ]);

    component.sort('DATE');

    expect(component.isDesc).toBe(false);
    expect(component.dataSource1).toEqual([
      { DATE: '2023-01-03T00:00:00Z' },
      { DATE: '2023-01-02T00:00:00Z' },
      { DATE: '2023-01-01T00:00:00Z' }
    ]);
  });

  it('should sort data correctly when property is not DATE', () => {
    component.dataSource1 = [
      { Name: 'B Package' },
      { Name: 'C Package' },
      { Name: 'A Package' }
    ];
    component.isDesc = false;

    spyOn(PaginationComponent, 'processPages').and.returnValue([['mockedPage']]);

    component.sort('Name');

    expect(component.isDesc).toBe(true);
    expect(component.dataSource1).toEqual([
      { Name: 'A Package' },
      { Name: 'B Package' },
      { Name: 'C Package' }
    ]);

    component.sort('Name');

    expect(component.isDesc).toBe(false);
    expect(component.dataSource1).toEqual([
      { Name: 'C Package' },
      { Name: 'B Package' },
      { Name: 'A Package' }
    ]);
  });

  it('should update dataSource after sorting', () => {
    component.dataSource1 = [{ Name: 'A' }, { Name: 'B' }];
    component.PAGES = 1;
    component.PER_PAGE = 10;

    const mockProcessedPages = [['mockedPage']];
    spyOn(PaginationComponent, 'processPages').and.returnValue(mockProcessedPages);

    component.sort('Name');

    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.dataSource1, component.PAGES, component.PER_PAGE);
    expect(component.dataSource).toEqual(mockProcessedPages);
  });

  it('should set show to 0 when closeCalc is called', () => {
    component.show = 1; // initial value
    component.closeCalc(null);
    expect(component.show).toBe(0);
  });

});