import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadCertificateComponent } from './download-certificate.component';
import { IntercomService,TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CertificateControllerService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

describe('DownloadCertificateComponent', () => {
  let component: DownloadCertificateComponent;
  let fixture: ComponentFixture<DownloadCertificateComponent>;
  let dialogRef: MatDialogRef<any>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DownloadCertificateComponent ],
      providers: [ MatSnackBar,
        { provide: IntercomService, useValue: { getISub: () => of({ customerId: 1 }) } },
        {
          provide: MatDialog, useValue: dialogRef 
        },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine.createSpy().and.returnValue(of([])),
            downloadCertificateByNameUsingGET: jasmine.createSpy().and.returnValue(of([])),
          },
        },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DownloadCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // describe('DownloadCertificateComponent', function() {

});
