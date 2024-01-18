import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing'; // Import RouterTestingModule

import { PackagesScreenComponent } from './packages-screen.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService, PackageVersionResourceService } from 'api-lib';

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


    await TestBed.configureTestingModule({
      declarations: [ PackagesScreenComponent ],
      imports: [RouterTestingModule,MatSnackBarModule,
                MatDialogModule], // Add RouterTestingModule to the imports array
      providers: [
                  { provide: PackageVersionResourceService, useValue: packageVersionResourceServiceMock },
                  { provide: DeviceControllerService, useValue: deviceControllerServiceMock },
                  { provide: FileUploadRequestResourceService, useValue: fileUploadRequestServiceMock },
                  { provide: PackageDataResourceService, useValue: packageDataServiceMock }
                ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeUndefined();
  });
});
