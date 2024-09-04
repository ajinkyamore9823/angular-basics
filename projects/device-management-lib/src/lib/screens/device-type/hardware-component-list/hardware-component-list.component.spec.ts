import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FileParserService, PopupComponent, IntercomService, TOASTER_TYPES, } from "common-lib";
import { HardwareComponentListComponent } from "./hardware-component-list.component";
import { ContentDataMappingResourceService, DeviceControllerService, DeviceTypeControllerService, PackageVersionResourceService, ReferenceDataFilesControllerService, } from "api-lib";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { RouterTestingModule } from "@angular/router/testing";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { unary } from "@angular/compiler/src/output/output_ast";
import { TranslateModule, TranslateService } from '@ngx-translate/core';


//class mockintercomservice{
//getPersist(key:string){

//  return mockselecteddevice;

// }

// setSelectedModule(value:string){

//}
//}

const mockselecteddevice = {
  deviceTypeId: 123,
};

describe("HardwareComponentListComponent", () => {
  let component: HardwareComponentListComponent;
  let fixture: ComponentFixture<HardwareComponentListComponent>;
  let intecomspy: jasmine.SpyObj<IntercomService>;
  let routerspy: jasmine.SpyObj<Router>;
  // let intercomService: IntercomService;

  const mock = {
    customerid: 123,
  };

  localStorage.setItem("selectedCustomer", JSON.stringify(mock));
  //localStorage.setItem('selectedDevice', JSON.stringify(mockselecteddevice));

  beforeEach(async () => {
    routerspy = jasmine.createSpyObj("Router", ["navigate", "navigateByUrl"]);
    intecomspy = jasmine.createSpyObj("IntercomService", [
      "getPersist",
      "setSelectedModule",
    ]);

    await TestBed.configureTestingModule({
      declarations: [HardwareComponentListComponent],
      imports: [RouterTestingModule, BrowserModule, HttpClientTestingModule, TranslateModule.forRoot()],
      providers: [TranslateService,
        DeviceTypeControllerService,
        ContentDataMappingResourceService,
        PackageVersionResourceService,
        DeviceControllerService,
        ReferenceDataFilesControllerService,
        { provide: Router, useValue: routerspy },
        { provide: IntercomService, useValue: intecomspy },
        { provide: MatDialog, useValue: {} },
        { provide: MatSnackBar, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HardwareComponentListComponent);
    component = fixture.componentInstance;
    //intercomService=TestBed.inject(IntercomService)
    //spyOn(intercomService, 'getPersist').and.returnValue(mockselecteddevice)
    intecomspy.getPersist.and.returnValue(mockselecteddevice);
    routerspy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    //intecomspy.setSelectedModule('device-mgmt')
    // component.selectedDevice= inter.getPersist('selectedDevice' )
    //spyOn(inter, 'getPersist').and.returnValue(mockselecteddevice);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should check cancleClicked naviagte to /screens/device-mgmt/device-type", () => {
    component.cancleClicked();
    fixture.detectChanges();

    expect(routerspy.navigateByUrl).toHaveBeenCalledWith(
      "/screens/device-mgmt/device-type"
    );
  });
});
