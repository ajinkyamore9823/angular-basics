import { ComponentFixture, TestBed, fakeAsync } from "@angular/core/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { of, throwError } from "rxjs";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { Router } from "@angular/router";

import { NewDeviceScreenComponent } from "./new-device-screen.component";
import {IntercomService,ErrorHandlingService,TOASTER_TYPES, } from "common-lib";
import {DeviceTypeControllerService,JsonNode,ProtocolResourceService,TblDeviceType, } from "api-lib";
import { DeviceManagementLibService } from "../../../device-management-lib.service";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { HttpResponse } from "@angular/common/http";

describe("NewDeviceScreenComponent", () => {
  let component: NewDeviceScreenComponent;
  let fixture: ComponentFixture<NewDeviceScreenComponent>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let mockDeviceTypeController: jasmine.SpyObj<DeviceTypeControllerService>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockDeviceManagementService: jasmine.SpyObj<DeviceManagementLibService>;

  beforeEach(async () => {
    mockIntercomService = jasmine.createSpyObj("IntercomService", [
      "showToaster",
      "getISub",
      "publish",
      "setPersist",
      "setSelectedModule",
    ]);
    mockDeviceTypeController = jasmine.createSpyObj(
      "DeviceTypeControllerService",
      ["createDeviceTypeUsingPOST"]
    );
    mockTranslateService = jasmine.createSpyObj("TranslateService", [
      "instant",
    ]);
    mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
    mockDeviceManagementService = jasmine.createSpyObj(
      "DeviceManagementLibService",
      ["getProtocolList", "getOTAListList"]
    );

    await TestBed.configureTestingModule({
      declarations: [NewDeviceScreenComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        ReactiveFormsModule,
        MatSnackBarModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        { provide: IntercomService, useValue: mockIntercomService },
        {
          provide: DeviceTypeControllerService,
          useValue: mockDeviceTypeController,
        },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: Router, useValue: mockRouter },
        {
          provide: DeviceManagementLibService,
          useValue: mockDeviceManagementService,
        },
        ErrorHandlingService,
        FormBuilder,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NewDeviceScreenComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  //   describe('ngOnInit', () => {
  //     it('should initialize form and load protocol and OTA options', () => {
  //       const protocolList = [{ protocolId: 1, protocolName: 'Protocol 1' }];
  //       const otaList = [{ otaTypeId: 1, otaTypeName: 'OTA 1' }];

  //       mockDeviceManagementService.getProtocolList.and.returnValue(of(protocolList));
  //       mockDeviceManagementService.getOTAListList.and.returnValue(of(otaList));
  //       mockIntercomService.getISub.and.returnValue(of({ customerId: 123 }));

  //       component.ngOnInit();

  //       expect(component.newDeviceForm).toBeDefined();
  //       expect(component.protolOption).toEqual(protocolList);
  //       expect(component.otaOption).toEqual(otaList);
  //       expect(component.selectedCustomerId).toBe(123);
  //     });

  //     it('should handle errors when loading protocol and OTA options', () => {
  //       mockDeviceManagementService.getProtocolList.and.returnValue(throwError('error'));
  //       mockDeviceManagementService.getOTAListList.and.returnValue(throwError('error'));

  //       spyOn(console, 'error');

  //       component.ngOnInit();

  //       expect(console.error).toHaveBeenCalledWith('Error fetching Protocol List:', 'error');
  //       expect(console.error).toHaveBeenCalledWith('Error fetching OTA Type List:', 'error');
  //     });
  //   });

  describe("createNewDeviceType", () => {
    beforeEach(() => {
      component.newDeviceForm = new FormBuilder().group({
        deviceTypeName: ["Device Name", []],
        deviceType: ["Device Type", []],
        acronym: ["ACR", []],
      });
      component.selectedProtocolId = 1;
      component.selectedOTAId = 2;
      component.selectedCustomerId = 123;

      mockTranslateService.instant.and.callFake((key: string) => key);
    });

    it("should call saveDevice if form is valid", () => {
      spyOn(component, "saveDevice");

      component.createNewDeviceType();

      expect(component.saveDevice).toHaveBeenCalled();
    });

    it("should show toaster if form is invalid", () => {
      component.newDeviceForm.controls["deviceTypeName"].setValue("");

      component.createNewDeviceType();

      expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
        component.FILL_MISSING_DETAILS,
        `${component.FILL_INFO_FOR} deviceTypeName `,
        TOASTER_TYPES.ERROR
      );
    });
  });

  describe("saveDevice", () => {

  });

  describe("afterSelectingProtocol", () => {
    it("should update selectedProtocolId and selectedProtocolOption", () => {
      const event = { protocolId: 1, protocolName: "Protocol 1" };

      component.afterSelectingProtocol(event);

      expect(component.selectedProtocolId).toBe(1);
      expect(component.selectedProtocolOption).toBe("Protocol 1");
    });
  });

  describe("afterSelectingOTA", () => {
    it("should update selectedOTAId and selectedOTAOption", () => {
      const event = { otaTypeId: 2, otaTypeName: "OTA 1" };

      component.afterSelectingOTA(event);

      expect(component.selectedOTAId).toBe(2);
      expect(component.selectedOTAOption).toBe("OTA 1");
    });
  });

  //   describe('ngOnDestroy', () => {
  //     it('should unsubscribe from selectedCustomerSubscription', () => {
  //       const spy = spyOn(component.selectedCustomerSubscription, 'unsubscribe');

  //       component.ngOnDestroy();

  //       expect(spy).toHaveBeenCalled();
  //     });
  //   });







});
