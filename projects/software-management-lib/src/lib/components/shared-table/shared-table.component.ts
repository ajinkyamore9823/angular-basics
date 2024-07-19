/*
    // jscpd:ignore-start
  */
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChildren,
  EventEmitter,
  ViewChild,
  OnDestroy,
} from "@angular/core";

import {
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";

import { DeviceTypeControllerService } from "api-lib";
import {
  emailValidator,
  ErrorHandlingService,
  IntercomService,
} from "common-lib";
import * as moment_ from "moment";
import { Subscription } from "rxjs";
/*
    // jscpd:ignore-end
  */

const moment = moment_;

@Component({
  selector: "lib-shared-table",
  templateUrl: "./shared-table.component.html",
  styleUrls: ["./shared-table.component.scss"],
  animations: [
    trigger("detailExpand", [
      state(
        "collapsed",
        style({
          height: "0px",
          minHeight: "0",
          visibility: "hidden",
        })
      ),
      state(
        "expanded",
        style({
          height: "*",
          visibility: "visible",
        })
      ),
      transition(
        "expanded <=> collapsed",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
    ]),
  ],
})
export class SharedTableComponent implements OnInit, OnChanges, OnDestroy {
  PACKAGE_COMPONENTS =
    "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PACKAGE_COMPONENTS";
  UPLOAD_FILE =
    "SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.UPLOAD_FILE";

  @ViewChild("child") child: any;
  @ViewChild("forBtnValue") forBtnValue: any;

  constructor(
    public deviceTypeController: DeviceTypeControllerService,
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService
  ) {}

  @ViewChildren("innerTables") innerTables: any;
  @Input() dataSource: any;
  @Input() innerDataSource: any;
  @Output() formDataChanged: EventEmitter<any> = new EventEmitter();
  @Output() contentOptionValue: EventEmitter<any> = new EventEmitter();
  @Input() versionNumber: any;
  // public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  innerDisplayedColumns = ["Component File Name", "Version No"];
  @Input() displayedColumns = [
    "SOFTWARE MANIFEST FILE",
    "VERSION NUMBER",
    "COMPONENT COUNT",
  ];
  public expandedElement: any;

  @Input() tabs = [this.PACKAGE_COMPONENTS, this.UPLOAD_FILE];

  @Input() activeTab = this.PACKAGE_COMPONENTS;

  @Input() fileData: any;

  updateUserForm: UntypedFormGroup;

  public newSWPkgForm: UntypedFormGroup;

  deciveType: any;
  isCompValid: boolean = true;
  dummyData = {
    "SOFTWARE MANIFEST FILE": "keys-4-11-test-ncs_OpSoftwareManifest.xml",
    "VERSION NUMBER": "04.11",
    "COMPONENT COUNT": 2,
    "Package Components": [
      {
        "COMPONENT FILE NAME": "Config table Download accepted",
        "VERSION NUMBER": "04.11",
      },
      {
        "COMPONENT FILE NAME": "Config table Download accepted",
        "VERSION NUMBER": "04.11",
      },
      {
        "COMPONENT FILE NAME": "Config table Download accepted",
        "VERSION NUMBER": "04.11",
      },
    ],
    "Upload File": [
      {
        "COMPONENT FILE NAME": "Config table Download accepted",
        "VERSION NUMBER": "04.11",
      },
    ],
  };

  @Input() isDisabled: boolean;
  @Input() contentOptions: any = {};
  @Input() formData: any = {
    title: "",
    target: "",
    description: "",
    deviceType: "",
    activationDate: null,
    deviceTypeIdSelected: "",
  };

  deviceType;
  deviceTypeOptions = [];
  showC = false;
  selectedDate = null;
  selectedTime = null;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  toggleRow(element: any) {
    this.expandedElement = this.expandedElement === element ? null : element;
    const filteredData = this.fileData.filter((x: any) => {
      if (
        x.OpSoftwareManifestCollection.OpSoftwareManifest[
          "component-file-name"
        ] === element["SOFTWARE MANIFEST FILE"]
      ) {
        return x;
      }
    });

    this.innerDataSource =
      this.fileData[0]?.OpSoftwareManifestCollection?.OpSoftwareManifest?.submanifest?.OpSoftwareSubmanifest.map(
        (x: any) => {
          return {
            "Component File Name": x["component-file-name"],
            "Version No": x["version-number"],
          };
        }
      );
  }

  getColumn(c) {
    return c.replace(/ /g, "");
  }

  showCalender() {
    this.showC = !this.showC;
  }

  afterDateSelected(date) {
    this.selectedDate = date;
    // this.selectedTime = time;
    this.formData.activationDate = date;
    this.checkPageValidation({ createBtn: "Upload" });
    console.log("selected--", this.selectedDate);
    console.log("newSWPkgForm", this.newSWPkgForm);
  }

  checkPageValidation(data: any) {
    if (
      this.newSWPkgForm.valid &&
      this.selectedDate &&
      this.formData.deviceType &&
      data.createBtn == "Upload"
    ) {
      this.isDisabled = false;
      this.contentOptions.createBtn = "Upload";
    } else {
      this.isDisabled = true;
      this.contentOptions.createBtn = "Upload";
    }
    if (Object.keys(data).length > 0 && data.createBtn == "Next") {
      this.isDisabled = false;
      this.contentOptions.createBtn = "Next";
      this.contentOptionValue.emit({ ...this.contentOptions });
    }
    this.contentOptions.isDisabled = this.isDisabled;
    this.contentOptionValue.emit({ ...this.contentOptions });
  }

  ngOnChanges() {
    if (this.formData) {
      this.formDataChanged.emit(this.formData);
    }
    this.showC = false;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.newSWPkgForm = new UntypedFormGroup({
      //Validators.pattern(new RegExp(/^(?=[a-zA-Z])([-._a-zA-Z0-9]+[a-zA-Z])?$/))

      swName: new UntypedFormControl(null, [
        Validators.required,
        Validators.maxLength(250),
        Validators.minLength(3),
      ]),

      description: new UntypedFormControl(null, [
        Validators.required,
        Validators.maxLength(500),
        Validators.minLength(3),
      ]),
    });
    // this.newSWPkgForm.markAllAsTouched();
    console.log("datasource>>>>>>>>>>.", this.dataSource);

    this.selectedCustomerSubscription = this.intercom
      .getISub("selectedCustomer")
      .subscribe((data) => {
        this.selectedCustomerId = data.customerId;
        if (this.selectedCustomerId) {
          this.deviceTypeController
            .getDeviceTypesUsingGET(this.selectedCustomerId, 1, 1000)
            .subscribe((resp: any) => {
              this.deviceTypeOptions = resp.content.map((option: any) => ({
                ...option,
                deviceOptions:
                  option.deviceType +
                  "  -  " +
                  option.deviceTypeName +
                  "  -  " +
                  option.protocolSupport.protocolName,
              }));
            });
        }
      });

    // console.log("datasource>>>>>>>>>>.", this.dataSource)

    // this.deviceTypeController.getDeviceTypesUsingGET(1, 1000).subscribe((resp: any) => {

    //   this.deviceTypeOptions = resp.content;

    // })

    this.showC = false;
  }

  createPackage() {
    console.log("clicked");
  }

  updateUser() {}

  selectedTab(tab) {
    this.activeTab = tab;
    this.newSWPkgForm.markAsUntouched();
  }

  // this.newSWPkgForm.reset(); }

  onUploadClicked() {}

  afterSelectingDeviceType(data) {
    console.log(data);
    this.formData.hardwareType = data.deviceType;
    this.formData.deviceType = data.deviceType; // name
    this.formData.deviceTypeIdSelected = data.deviceTypeId;
    this.checkPageValidation({ createBtn: "Upload" });
  }

  checkTabAfterValue(createDBtn) {
    this.checkPageValidation(createDBtn);
    // this.contentOptions.createBtn = createDBtn.createBtn
    // this.contentOptions.isDisabled = createDBtn.isDisabled
    //this.contentOptionValue.emit({isDisabled :createDBtn.isDisabled, createBtn: createDBtn.createBtn});
    //console.log('tabsss',this.contentOptions);
  }

  callShLib() {
    this.child.selectTab(1);
    this.forBtnValue.changeTab();
  }
}
