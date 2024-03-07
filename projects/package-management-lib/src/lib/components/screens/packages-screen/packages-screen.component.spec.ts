import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing'; // Import RouterTestingModule

import { PackagesScreenComponent } from './packages-screen.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { AccountResourceService, DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  let packageVersionResourceServiceMock: jasmine.SpyObj<PackageVersionResourceService>;
  let deviceControllerServiceMock: jasmine.SpyObj<DeviceControllerService>;
  let fileUploadRequestServiceMock: jasmine.SpyObj<FileUploadRequestResourceService>;
  let packageDataServiceMock: jasmine.SpyObj<PackageDataResourceService>;



  beforeEach(async () => {

    packageVersionResourceServiceMock = jasmine.createSpyObj('PackageVersionResourceService', ['getPackageVersionBySearchCriteriaUsingPOST', 'updatePackageVersionUsingPUT']);
    deviceControllerServiceMock = jasmine.createSpyObj('DeviceControllerService', ['getDevicesWithPkgVersionIdUsingGET']);
    fileUploadRequestServiceMock = jasmine.createSpyObj('FileUploadRequestResourceService', ['downloadPackageUsingGET']);
    packageDataServiceMock = jasmine.createSpyObj('PackageDataResourceService', ['updateStatusForMultiplePackageDataUsingPUT']);
    const accountResourceServiceMock = jasmine.createSpyObj('AccountResourceService', ['getAccountDetailsUsingGET']);



    await TestBed.configureTestingModule({
      declarations: [ PackagesScreenComponent ],
      imports: [RouterTestingModule,MatSnackBarModule,
                MatDialogModule,HttpClientModule], // Add RouterTestingModule to the imports array
      providers: [
                  { provide: PackageVersionResourceService, useValue: packageVersionResourceServiceMock },
                  { provide: DeviceControllerService, useValue: deviceControllerServiceMock },
                  { provide: FileUploadRequestResourceService, useValue: fileUploadRequestServiceMock },
                  { provide: PackageDataResourceService, useValue: packageDataServiceMock },
                  { provide: AccountResourceService, useValue: accountResourceServiceMock },
                ]
    })
    .compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  // it('should create', () => {
  //   expect(component).toBeDefined();
  // });
  
});
