import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";
import {
  ErrorHandlingService,
  IntercomService,
  TOASTER_TYPES,
} from "common-lib";
import { EditVehicleMonitoringComponent } from "./edit-vehicle-monitoring.component";
import { RouterTestingModule } from "@angular/router/testing";
import { BrowserModule, By } from "@angular/platform-browser";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatMenuModule } from "@angular/material/menu";
import { TrackVehicleControllerService, VehicleResourceService } from "api-lib";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { of, throwError } from "rxjs";
import { FormControl, FormGroup } from "@angular/forms";

import {
  TranslateService,
  TranslateModule,
  TranslateLoader,
} from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { HttpClient } from "@angular/common/http";

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

const mockselecteddevice = {
  vin: 123,
};

describe("EditVehicleMonitoringComponent", () => {
  let component: EditVehicleMonitoringComponent;
  let fixture: ComponentFixture<EditVehicleMonitoringComponent>;
  let intecomspy: jasmine.SpyObj<IntercomService>;
  let router: Router;
  let spyTrackVehicleControllerService: TrackVehicleControllerService;
  let spyVehicleResourceService: VehicleResourceService;
  beforeEach(async () => {
    intecomspy = jasmine.createSpyObj("IntercomService", [
      "getPersist",
      "setSelectedModule",
      "showToaster",
      "publish",
    ]);
    await TestBed.configureTestingModule({
      declarations: [EditVehicleMonitoringComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient],
          },
        }),
      ],
      providers: [
        TrackVehicleControllerService,
        VehicleResourceService,

        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} },
        { provide: MatSnackBar, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: IntercomService, useValue: intecomspy },
        TranslateService,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehicleMonitoringComponent);
    intecomspy.getPersist.and.returnValue(mockselecteddevice);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    spyTrackVehicleControllerService = TestBed.inject(
      TrackVehicleControllerService
    );
    spyVehicleResourceService = TestBed.inject(VehicleResourceService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should navigate to the correct route when onCancel is clicked", () => {
    const spyNavigateByUrl = spyOn(router, "navigateByUrl").and.stub();
    component.onCancel();
    fixture.detectChanges();

    // Expect that the navigateByUrl method is called with the correct route
    expect(spyNavigateByUrl).toHaveBeenCalledWith(
      "/screens/trip-mgmt/vehicle-monitoring"
    );
  });

  it("should return form controls", () => {
    component.newVehicleForm = new FormGroup({
      licenceNo: new FormControl(null),
      friendlyName: new FormControl(null),
    });

    spyOn(component, "getformControls").and.returnValue({
      licenceNo: new FormControl("mockedLicenceNo"),
      friendlyName: new FormControl("mockedLicenceNo"),
      // add more controls if needed
    });

    component.saveDevice();

    fixture.detectChanges();

    expect(component.updateData.licenceNo).toBe("mockedLicenceNo");
    expect(component.updateData.friendlyName).toBe("mockedLicenceNo");
  });

  // it("should trigger form submission Getting 403 error", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const errorResponse: any = {
  //     status: 403,
  //     error: {
  //       detail: "Permission denied",
  //     },
  //   };

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(throwError(errorResponse));

  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Access Denied",
  //     "Your current role doesn’t have permission to perform the respective action please contact the administrator",
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(mocksave).toHaveBeenCalled();
  // }));

  // it("should trigger form submission Getting 417 error", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const errorResponse: any = {
  //     status: 417,
  //     error: {
  //       detail: "Permission denied",
  //     },
  //   };

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(throwError(errorResponse));

  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Failed to update vehicle details",
  //     "The vehicle  is currently being used for onboarded devices.",
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(mocksave).toHaveBeenCalled();
  //   expect(component.newVehicleForm.valid).toBeTruthy();
  // }));

  // it("should trigger form submission Getting  error", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const errorResponse: any = {
  //     error: {
  //       message: "Internal Server Error",
  //       status: "Permmision Denied",
  //     },
  //   };

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(throwError(errorResponse));

  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Permmision Denied",
  //     `Update vehicle failed due to "${errorResponse?.error?.message}"`,
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(mocksave).toHaveBeenCalled();
  //   expect(component.newVehicleForm.valid).toBeTruthy();
  // }));

  // it("should trigger form submission Getting 404 error", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const errorResponse: any = {
  //     status: 404,
  //     error: {
  //       detail: "Vehicle Id Not Found",
  //     },
  //   };

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(throwError(errorResponse));

  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Error",
  //     "Vehicle Id Not Found",
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(mocksave).toHaveBeenCalled();
  //   expect(component.newVehicleForm.valid).toBeTruthy();
  // }));

  // it("should trigger form submission Getting 404 error", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const errorResponse: any = {
  //     status: 404,
  //     error: {
  //       detail: "Vehicle Id Not Found",
  //     },
  //   };

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(throwError(errorResponse));
  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Error",
  //     "Vehicle Id Not Found",
  //     TOASTER_TYPES.ERROR
  //   );
  //   expect(mocksave).toHaveBeenCalled();
  //   expect(component.newVehicleForm.valid).toBeTruthy();
  // }));

  // it("should trigger form submission Success", fakeAsync(() => {
  //   component.newVehicleForm.setValue({
  //     licenceNo: "ABC123",
  //     friendlyName: "Car",
  //   });

  //   const mockres: any = {
  //     vehicleid: 123,
  //   };

  //   const spyNavigateByUrl = spyOn(router, "navigateByUrl").and.stub();

  //   // const mockVehicleResourceService = spyOn(
  //   //   spyVehicleResourceService,
  //   //   "updateVehicleAdtnlDetailsUsingPUT"
  //   // ).and.returnValue(of(mockres));

  //   const result = component.validate();
  //   const mocksave = spyOn(component, "saveDevice").and.callThrough();
  //   component.saveDevice();
  //   component.onCancel();
  //   tick();
  //   fixture.detectChanges();
  //   expect(result).toBeTruthy();
  //   expect(mocksave).toHaveBeenCalled();
  //   expect(component.newVehicleForm.valid).toBeTruthy();
  //   expect(spyNavigateByUrl).toHaveBeenCalledWith(
  //     "/screens/trip-mgmt/vehicle-monitoring"
  //   );
  //   expect(intecomspy.showToaster).toHaveBeenCalledWith(
  //     "Vehicle Details Updated",
  //     `Vehicle Details Updated Successfully`,
  //     TOASTER_TYPES.SUCCESS
  //   );
  // }));
});
