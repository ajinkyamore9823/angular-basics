import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagesScreenComponent } from './packages-screen.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackagesDetailsComponent } from '../packages-details/packages-details.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;

  beforeEach(() => {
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
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
