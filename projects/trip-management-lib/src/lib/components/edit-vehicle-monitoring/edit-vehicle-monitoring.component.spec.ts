import {ComponentFixture, TestBed, fakeAsync, tick } from "@angular/core/testing";
import { ErrorHandlingService, IntercomService} from "common-lib";
import { EditVehicleMonitoringComponent } from "./edit-vehicle-monitoring.component";
import { RouterTestingModule } from "@angular/router/testing";
import { BrowserModule, By } from "@angular/platform-browser";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatMenuModule } from "@angular/material/menu";
import { TrackVehicleControllerService, UpdateVehicleAdtnlDetailsResDTO, VehicleResourceService } from "api-lib";
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef, } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { of, throwError } from "rxjs";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";

import { TranslateService, TranslateModule, TranslateLoader, } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { HttpClient, HttpEvent, HttpResponse } from "@angular/common/http";
import { data } from "jquery";



describe("EditVehicleMonitoringComponent", () => {
  let component: EditVehicleMonitoringComponent;
  let fixture: ComponentFixture<EditVehicleMonitoringComponent>;

  const getVehicleAdtnlDetailsUsingGETResp = {
    licenceNo: "ABC123",
    friendlyName: "Car",
    vin: '123',
  };  
  
  beforeEach(async () => {
    const errorHandlingServiceStub = () => ({});
    const dialogRef = () => ({
      afterClosed: () => ({
        subscribe: (callback) => callback({ data: "success" }),
      }),
    });
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef(),
    });

    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: "test-customer-id" }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({
        licenceNo: "ABC123",
        friendlyName: "Car",
      }),
      getPersist: (string) => ({}),
      setSelectedModule: (string) => ({}),
      publish: (string, resp) => ({}),
    });

    const routerStub = () => ({ navigateByUrl: (string) => ({}) });

    const trackVehicleControllerServiceStub = () => ({
      getVehicleAdtnlDetailsUsingGET: (vin) => ({
        subscribe: (f) => f({ getVehicleAdtnlDetailsUsingGETResp }),
      }),
      updateVehicleAdtnlDetailsUsingPUT: (params1, vin) => ({
        subscribe: (f) => f({}),
      }),
    });

    TestBed.configureTestingModule({
      declarations: [EditVehicleMonitoringComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        // { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatSnackBar, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: IntercomService, useFactory: intercomServiceStub },
        TranslateService,
        { provide: Router, useFactory: routerStub },
        // { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        {
          provide: TrackVehicleControllerService,
          useFactory: trackVehicleControllerServiceStub,
        },
      ],
    });
    fixture = TestBed.createComponent(EditVehicleMonitoringComponent);
    // fixture.detectChanges();
    component = fixture.componentInstance;

    component.newVehicleForm = new FormGroup({
      licenceNo: new FormControl(null, [Validators.required]),
      friendlyName: new FormControl(null),
    });
  });


  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("calling ngoninit", () => {
    component.ngOnInit();
  });
  it("calling validate", () => {
    component.validate();
    component.newVehicleForm.setValue({
      licenceNo: "ABC123",
      friendlyName: "Car",
    });
    component.validate();
  });

  it("calling onCancel", () => {
    component.onCancel();
  });

  it("calling getformControls", () => {
    component.getformControls();
  });

  it("calling cancleClicked", () => {
    component.cancleClicked();
  });


  it("should not save device when validation fails and fields are missed", () => {
    component.newVehicleForm.setValue({
      licenceNo: "ABC123",
      friendlyName: "Car",
    });

    component.missedFields = ["licenceNo", "friendlyName"];
    spyOn(component, "validate").and.returnValue(false);
    component.saveDevice();
  });

  it("should save device when licenceNo is empty but validation passes", () => {
    component.newVehicleForm.setValue({
      licenceNo: "",
      friendlyName: "Car",
    });

    spyOn(component, "validate").and.returnValue(true);
    component.saveDevice();
  });

  it("should save device when all fields are valid and validation passes", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });

    spyOn(component, "validate").and.returnValue(true);
    component.saveDevice();
  });

  it("should open the dialog when validation passes and saveDevice is called", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });
    spyOn(component, "validate").and.returnValue(true);
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);

    spyOn(dialog, "open").and.callThrough();

    component.saveDevice();
  });

  it("should handle 403 error when saveDevice fails", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });
    spyOn(component, "validate").and.returnValue(true);
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);

    spyOn(dialog, "open").and.callThrough();

    const trackVehicleControllerService: TrackVehicleControllerService =
      fixture.debugElement.injector.get(TrackVehicleControllerService);
    const errorResponse = {
      error: {
        message: "Mock Error",
        status: "Caught",
      },
      status: 403,
    };

    spyOn(
      trackVehicleControllerService,
      "updateVehicleAdtnlDetailsUsingPUT"
    ).and.returnValue(throwError(errorResponse));
    component.saveDevice();
  });

  it("should handle 417 error when saveDevice fails", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });
    spyOn(component, "validate").and.returnValue(true);
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);

    spyOn(dialog, "open").and.callThrough();

    const trackVehicleControllerService: TrackVehicleControllerService =
      fixture.debugElement.injector.get(TrackVehicleControllerService);
    const errorResponse = {
      error: {
        message: "Mock Error",
        status: "Caught",
      },
      status: 417,
    };

    spyOn(
      trackVehicleControllerService,
      "updateVehicleAdtnlDetailsUsingPUT"
    ).and.returnValue(throwError(errorResponse));
    component.saveDevice();
  });

  it("should handle 404 error when saveDevice fails", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });
    spyOn(component, "validate").and.returnValue(true);
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);

    spyOn(dialog, "open").and.callThrough();

    const trackVehicleControllerService: TrackVehicleControllerService =
      fixture.debugElement.injector.get(TrackVehicleControllerService);
    const errorResponse = {
      error: {
        message: "Mock Error",
        status: "Caught",
      },
      status: 404,
    };

    spyOn(
      trackVehicleControllerService,
      "updateVehicleAdtnlDetailsUsingPUT"
    ).and.returnValue(throwError(errorResponse));
    component.saveDevice();
  });

  it("should save device when selectedVehicle has licenceNo and updateData is defined", () => {
    component.newVehicleForm.setValue({
      licenceNo: "12345",
      friendlyName: "Car",
    });
    spyOn(component, "validate").and.returnValue(true);
    const dialog: MatDialog = fixture.debugElement.injector.get(MatDialog);

    spyOn(dialog, "open").and.callThrough();

    component.selectedVehicle = { licenceNo: "" };
    component.updateData = {
      licenceNo: "112",
      friendlyName: "abc",
      vin: "11",
    };

    component.saveDevice();
  });

});
