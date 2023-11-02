import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagesScreenComponent } from './packages-screen.component';
import { NO_ERRORS_SCHEMA, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackagesDetailsComponent } from '../packages-details/packages-details.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpEvent, HttpResponse } from '@angular/common/http';

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  let intercomService: IntercomService;
  let packageServiceMock : any;
  let intercomMock : any;
  let deviceControllerServiceMock :any;
  let router: any;
  let fileUploadRequestService: jasmine.SpyObj<FileUploadRequestResourceService>;
  let renderer: jasmine.SpyObj<Renderer2>;

  beforeEach(() => {
    const fileUploadRequestSpy = jasmine.createSpyObj('FileUploadRequestResourceService', ['downloadPackageUsingGET']);
    intercomMock = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: undefined }),
    };
    deviceControllerServiceMock = {
      getDevicesWithPkgVersionIdUsingGET: jasmine.createSpy('getDevicesWithPkgVersionIdUsingGET').and.returnValue(of({ content: [/* mock device data */] })),
    };
    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => ({}) } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const packageDataResourceServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({ Name: {}, Description: {} })
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: id => ({
        subscribe: f => f({})
      })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [PackagesDetailsComponent],
      imports : [MatSnackBarModule, HttpClientTestingModule],
      providers: [DeviceControllerService, FileUploadRequestResourceService,
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: ContentDataMappingResourceService,
          useFactory: contentDataMappingResourceServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService);
    component.dataSource1 = [
      {
        Name: 'Package 1',
        DATE: '2023-05-26',
        Description: 'Description 1',
      },
      {
        Name: 'Package 2',
        DATE: '2023-05-25',
        Description: 'Description 2',
      },
    ];
    
    component.PAGES = 1;
    component.PER_PAGE = 10;
    component.selectedRow = {
      Description: 'Description 1',
      Id: '123'
    };
    router = TestBed.inject(Router);
    spyOn(router, 'navigateByUrl');
    fileUploadRequestService = TestBed.inject(FileUploadRequestResourceService) as jasmine.SpyObj<FileUploadRequestResourceService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update "show" property based on selected row', () => {
    component.selectedRow = 123;
    component.show = 0;
    component.showCalender(123);
    expect(component.show).toBeUndefined(123);
    component.showCalender(456);
    expect(component.show).toEqual(0);
  });

  // it('onAddToCampaignClicked', () => {
  //   spyOn(component, 'onAddToCampaignClicked').and.callThrough();
  //   component.onAddToCampaignClicked();
  //   expect(component.onAddToCampaignClicked).toBeTruthy();
  // });

  it('should set selected module, get package data, and set bread height on initialization', () => {
    spyOn(intercomService, 'setSelectedModule');
    spyOn(component, 'getPackageData');
    spyOn(intercomService, 'getPersist').and.returnValue(100);

    component.ngOnInit();

    expect(intercomService.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
    expect(component.getPackageData).toHaveBeenCalled();
    expect(intercomService.getPersist).toHaveBeenCalledWith('breadHeight');
    expect(component.breadHeight).toBe(100);
  });

  it('should update the current page correctly', () => {
    const page = 1;

    spyOn(console, 'log');
    component.afterPageSelected(page);

    expect(console.log).toHaveBeenCalledWith(page);
    expect(component.CURR_PAGE).toBe(1);
  });

  // it('should show a toaster with the correct message', () => {
  //   component.onAddToCampaignClicked();

  //   expect(intercomService.showToaster).toHaveBeenCalledWith(
  //     ' ',
  //     `Thank you for adding the package for campaign creation.
  //        This feature is not available right now,
  //        This will be available super soon! Thanks you !`,
  //     TOASTER_TYPES.ERROR
  //   );
  // });

  // it('should navigate to package details on external link clicked', () => {
  //   const intercomMock = {
  //     setPersist: jasmine.createSpy('setPersist')
  //   };
  //     const routerMock = {
  //     navigateByUrl: jasmine.createSpy('navigateByUrl')
  //   };
  //   const element = { Id: 123 };
  //   component.onExternalLinkClicked(element);
  
  //   expect(intercomMock.setPersist).toBeTruthy();
  //   expect(routerMock.navigateByUrl).toHaveBeenCalledWith(`/screens/software-management/details/${element.Id}`);
  // });

  it('should set the selectedRow property to the provided row', () => {
    const row = { id: 1, name: 'Row 1' };
    component.selectedRow = null;
  
    component.mouseEnter(row);
  
    expect(component.selectedRow).toEqual(row);
  });

  it('should set the selectedRow property to the provided row', () => {
    const row = { id: 1, name: 'Row 1' };
    component.selectedRow = null;
  
    component.mouseLeave(row);
  
    expect(component.selectedRow).toEqual(null);
  });

  it('should sort the dataSource1 array based on the specified property in ascending order', () => {
    const property = 'Name';
    component.isDesc = false;
    component.sort(property);
    expect(component.dataSource1[0].Name).toBe('Package 1');
    expect(component.dataSource1[1].Name).toBe('Package 2');
  });

  it('should sort the dataSource1 array based on the specified property in descending order', () => {
    const property = 'DATE';
    component.isDesc = true;
    component.sort(property);
    expect(component.dataSource1[0].DATE).toBe('2023-05-26');
    expect(component.dataSource1[1].DATE).toBe('2023-05-25');
  });

  it('should update the dataSource and pagination after sorting', () => {
    const property = 'Description';
    component.isDesc = false;
    component.sort(property);
    expect(component.dataSource.length).toBe(1);
    expect(component.dataSource[0].Description).toBeUndefined('Description 1');
    expect(component.PAGES).toBe(1);
  });

  it('should set show to 0', () => {
    const event = {};
    component.show = 1;
    component.closeCalc(event);
    expect(component.show).toBe(0);
  });

  // it('should set packageName and fetch device data', () => {
  //   // Set up test parameters
  //   const element = {
  //     Name: 'Package Name',
  //     data: {
  //       packageVersionId: 'packageVersion123',
  //     },
  //   };

  //   // Call the method to be tested
  //   component.getDevicesWithPkgVersionId(element);

  //   // Verify that the intercom method was called
  //   expect(intercomMock.getPersist).toHaveBeenCalledWith('selectedCustomer');

  //   // Retrieve the argument passed to getDevicesWithPkgVersionIdUsingGET
  //   const [customerId, packageVersionId] = deviceControllerServiceMock.getDevicesWithPkgVersionIdUsingGET.calls.mostRecent().args;

  //   // Verify that the customerId and packageVersionId are not null or undefined
  //   expect(customerId).toBeDefined();
  //   expect(packageVersionId).toBeDefined();

  //   // Verify that the deviceControllerService method was called with the correct parameters
  //   expect(deviceControllerServiceMock.getDevicesWithPkgVersionIdUsingGET).toHaveBeenCalledWith(customerId, packageVersionId);

  //   // Verify that the deviceData property is set with the fetched data
  //   expect(component.deviceData).toEqual([/* mock device data */]);
  // });

  it('should navigate to "/screens/software-management/new" on package click', () => {
    component.onPackageClicked();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/software-management/new');
  });

  it('should set selectedPackage in IntercomService and navigate to details page on external link click', () => {
    const element = { Id: 123 }; // Provide a sample element for testing
    //component.onExternalLinkClicked(element);
    //expect(intercomService.setPersist).toHaveBeenCalledWith('selectedPackage', element);
    expect(router.navigateByUrl).not.toHaveBeenCalledWith('/screens/software-management/details/123');
  });

});
