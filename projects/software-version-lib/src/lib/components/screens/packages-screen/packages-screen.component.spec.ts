
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { waitForAsync } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ChangeDetectorRef, Renderer2 } from '@angular/core';
import { of } from 'rxjs';
//import { PackagesScreenComponent } from './packages-screen.component';
import { IntercomService, ErrorHandlingService, MenuService, TOASTER_TYPES } from 'common-lib';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService, SoftwareVersionResourceService, AccountResourceService } from 'api-lib';

import { PackagesScreenComponent } from './packages-screen.component';

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  
  beforeEach(async () => {
    
    await TestBed.configureTestingModule({
      declarations: [ PackagesScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  
});

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  let router: jasmine.SpyObj<Router>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let intercom: jasmine.SpyObj<IntercomService>;
  let deviceControllerService: jasmine.SpyObj<DeviceControllerService>;

  beforeEach(waitForAsync(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'getPersist', 'showToaster', 'setPersist']);
    const errorHandlingServiceSpy = jasmine.createSpyObj('ErrorHandlingService', ['handle']);
    const packageServiceSpy = jasmine.createSpyObj('PackageVersionResourceService', ['']);
    const packageDataServiceSpy = jasmine.createSpyObj('PackageDataResourceService', ['']);
    const deviceControllerServiceSpy = jasmine.createSpyObj('DeviceControllerService', ['getDevicesByPackageVersionId']);
    const fileUploadRequestServiceSpy = jasmine.createSpyObj('FileUploadRequestResourceService', ['']);
    const softwareVersionResourceServiceSpy = jasmine.createSpyObj('SoftwareVersionResourceService', ['getAllSoftwareVersionUsingGET', 'disableSoftwareVersionUsingPUT']);
    const accountResourceServiceSpy = jasmine.createSpyObj('AccountResourceService', ['']);
    const menuServiceSpy = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);

    TestBed.configureTestingModule({
      declarations: [PackagesScreenComponent],
      providers: [
        { provide: Router, useValue: routerSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: IntercomService, useValue: intercomSpy },
        { provide: ErrorHandlingService, useValue: errorHandlingServiceSpy },
        { provide: PackageVersionResourceService, useValue: packageServiceSpy },
        { provide: PackageDataResourceService, useValue: packageDataServiceSpy },
        { provide: DeviceControllerService, useValue: deviceControllerServiceSpy },
        { provide: FileUploadRequestResourceService, useValue: fileUploadRequestServiceSpy },
        { provide: SoftwareVersionResourceService, useValue: softwareVersionResourceServiceSpy },
        { provide: AccountResourceService, useValue: accountResourceServiceSpy },
        { provide: MenuService, useValue: menuServiceSpy },
        ChangeDetectorRef,
        Renderer2
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    intercom = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    deviceControllerService = TestBed.inject(DeviceControllerService) as jasmine.SpyObj<DeviceControllerService>;
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit and initialize data', () => {
    spyOn(component, 'getVersionData');
    intercom.getPersist.and.returnValue(100);
    
    component.ngOnInit();
    
    expect(intercom.setSelectedModule).toHaveBeenCalledWith('binary-mgmt');
    expect(component.getVersionData).toHaveBeenCalled();
    expect(component.breadHeight).toBe(100);
  });
});


