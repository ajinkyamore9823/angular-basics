import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ErrorPopupComponent } from "./error-popup.component";
import { CertificateControllerService } from "api-lib";
import {
  ErrorHandlingService,
  IntercomService,
  SnackBarService,
  TOASTER_TYPES,
} from "common-lib";
import { MatSnackBar } from "@angular/material/snack-bar";
import { OverlayModule } from "@angular/cdk/overlay";
import { of } from "rxjs";
import { InjectionToken } from "@angular/core";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
describe("ErrorPopupComponent", () => {
  // let component: ErrorPopupComponent;
  let fixture: ComponentFixture<ErrorPopupComponent>;
  let dialogRef: MatDialogRef<any>;
  let dialogSpy = jasmine.createSpyObj("MatDialogRef", ["close"]);
  let MAT_DIALOG_DATA = new InjectionToken<any>("MAT_DIALOG_DATA");
  let mockDialogRef = {} as MatDialogRef<ErrorPopupComponent>;
  let mockDialog = {} as MatDialog;
  let testData = { message: "Sample error message" };

  let component = new ErrorPopupComponent(mockDialogRef, mockDialog, testData);
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({
      getErrorMsgsForFields: (string) => ({}),
    });
    await TestBed.configureTestingModule({
      declarations: [ErrorPopupComponent],
      providers: [
        MatSnackBar,
        SnackBarService,
        OverlayModule,
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        {
          provide: IntercomService,
          useValue: { getISub: () => of({ customerId: 1 }) },
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        {
          provide: MatDialog,
          useValue: dialogRef,
        },
        {
          provide: CertificateControllerService,
          useValue: {
            fetchCertificateNamesUsingGET: jasmine
              .createSpy()
              .and.returnValue(of([])),
            downloadCertificateByNameUsingGET: jasmine
              .createSpy()
              .and.returnValue(of([])),
            generateLeafCertificateUsingPOST: jasmine
              .createSpy()
              .and.returnValue(of([])),
          },
        },
      ],
    }).compileComponents();
    dialogRef = TestBed.inject(MatDialogRef);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ErrorPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it("should create", () => {
  //   expect(component).toBeTruthy();
  // });
  
});
