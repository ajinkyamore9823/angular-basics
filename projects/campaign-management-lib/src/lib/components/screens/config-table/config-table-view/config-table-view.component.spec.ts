import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, FileUploadRequestResourceService, PackageVersionResourceService } from 'api-lib';

import { ConfigTableViewComponent } from './config-table-view.component';

describe('ConfigTableViewComponent', () => {
  let component: ConfigTableViewComponent;
  let fixture: ComponentFixture<ConfigTableViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigTableViewComponent],
      imports: [RouterTestingModule, MatSnackBarModule, MatDialogModule, HttpClientTestingModule],
      providers: [PackageVersionResourceService, FileUploadRequestResourceService, DeviceControllerService ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigTableViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
