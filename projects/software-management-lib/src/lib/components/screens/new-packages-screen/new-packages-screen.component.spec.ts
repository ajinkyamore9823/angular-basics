import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPackagesScreenComponent } from './new-packages-screen.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { ContentDataMappingResourceService, DeviceTypeControllerService, FileUploadRequestResourceService, PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';

describe('NewPackagesScreenComponent', () => {
  let component: NewPackagesScreenComponent;
  let fixture: ComponentFixture<NewPackagesScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewPackagesScreenComponent ],
      imports : [
        MatDialogModule,
        RouterTestingModule,
        HttpClientTestingModule<
        MatSnackBarModule
      ],
      providers: [PackageDataResourceService, PackageVersionResourceService, ContentDataMappingResourceService, DeviceTypeControllerService, FileUploadRequestResourceService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
