import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { ErrorHandlingService, IntercomService, PopupPocComponent, TOASTER_TYPES } from "common-lib";
import {
  CampaignRequestResourceService,
  DeviceUpdateResourceService,
} from "api-lib-poc";
import { PopupComponent } from "common-lib";
import { Router } from "@angular/router";
import {
  UntypedFormGroup,
} from "@angular/forms";
import { CreateCampaignPopupComponent } from "../../../shared/create-campaign-popup/create-campaign-popup.component";

@Component({
  selector: "lib-create-software-campaign",
  templateUrl: "./create-software-campaign.component.html",
  styleUrls: ["./create-software-campaign.component.css"],
})
export class CreateSoftwareCampaignComponent implements OnInit {
  campaignsList: any;
  createCampaignPayload: any = {
    activationTime: "",
    assetSelectionStrategy: "",
    batchCount: 0,
    batchExecutionThreshold: 0,
    campaignPriority: "",
    contentType: "",
    customerId: null,
    description: "",
    deviceDTOList: [],
    deviceGroupId: 0,
    filterCriteria: "",
    orchestrationStrategy: "",
    orchestrationType: "",
    otaCampaignType: "",
    packageId: [],
    retryCount: 0,
    targetType: "",
    targetTypeId: null,
    title: "",
    version: "",
  };

  missedFields = [];
  newCampaignForm: UntypedFormGroup;
  selectedCustomer: any;
  priorityOptions = ["REGULAR", "CRITICAL"];
  selectedPriority: string = this.priorityOptions[0];
  combinedCampaignName: string = "";
  selectedOrchestrationType: boolean;
  batchOrchestrationType: string;
  orchestrationSelectedType: any;
  batchExecutionPercentage: number = 0;
  numberOfRetries: number;
  isBatchOrchestration: boolean = false;
  toggleValue: any;
  buttonClicked = false;
  helpBoxOpen = false;
  userSelectsManual: boolean = false;
  formFieldsTouched: boolean = false;
  id: any;
  campaignIds: any;
  description: string = "";
  errorText: string = "";
  campaignName: string = "";
  errorTextCampaign: string = "";
  tableData=[]
  statusCounts:any
  showTab=[]
  createCampaingClicked: boolean = false;

  @Input() data: any;
  @Input() packageData: any;
  @Input() deviceCount: number;
  @Input() activeTab: any;
  @Input() selectedDeviceIds: any;
  @Input() campaignData: any;
  @Input() selectedPackage: any;
  @Input() selectedDevicesCount: number;
  @Output() createCampaignClicked: EventEmitter<void> =
    new EventEmitter<void>();
  binaryPackage: any;

  constructor(
    public router: Router,
    private dialog: MatDialog,
    public campaignResourceService: CampaignRequestResourceService,
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    public dialogRef: MatDialogRef<CreateCampaignPopupComponent>,
    public deviceUpdateResourceService: DeviceUpdateResourceService
  ) {}

  ngOnInit(): void {
    this.createCampaingClicked = false;
    this.buttonClicked = false;
    this.helpBoxOpen = false;
    this.selectedCustomer = this.intercom.getPersist("selectedCustomer");
    if (this.data && this.formFieldsTouched) {
      this.buttonClicked = true;
      this.onCreateCampaignClicked();
    }
  }


  ngOnChanges(changes: SimpleChanges): void {
    if(changes.selectedDevicesCount.currentValue){
      this.selectedDevicesCount = changes.selectedDevicesCount.currentValue;
    }
    if (this.data) {
      this.campaignName = this.data.pkgTitle;
      this.binaryPackage = this.intercom.getPersist("selectedPackageVersionId")?.data?.fileUploadReqDTO?.fileName;
    }
  }


  public onCreateCampaignClicked() {
    if (this.validate()) {
      this.data['description'] = this.description;
      this.data['title'] = this.campaignName;
      this.createCampaignPayload = this.data;
      this.confirmCreateCampaign();
    }
  }

  public createCampaignUsingDevices(payload) {
    const loadingPopup = this.dialog.open(PopupPocComponent, {
      data: {
        title: "Creating Campaign",
        description: "Please wait...",
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
      disableClose: true,
    });

    const updatedPayload = this.updatePayLoad(payload);
    this.campaignResourceService
      .createFleetCampaignUsingPOST(updatedPayload)
      ?.subscribe(
        (x: any) => {
          loadingPopup?.close();
          const successDiaglo = this.dialog.open(PopupPocComponent, {
            data: {
              title: "New Campaign Created",
              description: `New campaign has been created`,
              type:TOASTER_TYPES.SUCCESS
            },
          });
          setTimeout(() => {
            localStorage.removeItem("selectedPackageVersionId");
            successDiaglo?.close();
            this.router.navigateByUrl(
              "screens/data-logging/software-list"
            );
          }, 600);
        },
        (err: any) => {
          loadingPopup?.close();
          if (err) {
            let title = "Campaign Creation Failed";
            let desc =
              "We were unable to create the campaign at this time. Please try again later.";
            if (err.status === 403) {
              title = "Access Denied";
              desc =
                "Your current role doesn’t have permission to perform the respective action please contact the administrator.";
            }
            const errDialog = this.dialog.open(PopupPocComponent, {
              data: {
                title: title,
                description: desc,
                type:TOASTER_TYPES.ERROR
              },
            });
          }
        }
      );
  }


   updatePayLoad(payload: any): any {
    const vehicleHierarchy = payload.vehicleHierarchy;
    const filterCriteria = JSON.parse(payload.filterCriteria);
    const vehicleIds: number[] = filterCriteria.vehicle_id?.$in || [];
    const idsToRemove: number[] = [];
  
    for (const vehicleId in vehicleHierarchy) {
      if (
        vehicleHierarchy.hasOwnProperty(vehicleId) &&
        Object.keys(vehicleHierarchy[vehicleId].devices || {}).length === 0
      ) {
        delete vehicleHierarchy[vehicleId];
        idsToRemove.push(Number(vehicleId));
      }
    }
  
    filterCriteria.vehicle_id.$in = vehicleIds.filter(
      id => !idsToRemove.includes(id)
    );
  
    payload.filterCriteria = JSON.stringify(filterCriteria);
  
    return payload;
  }

  

  public goBack() {
    this.router.navigateByUrl("/screens/data-logging/software-list");
  }

  public validate() {
    if (this.campaignName == "" || this.errorTextCampaign != "") {
      this.errorTextCampaign = "Campaign name is a required field";
      this.intercom.showToaster(
        "Validation Error",
        "Please fill in all the required fields.",
        TOASTER_TYPES.ERROR
      );
      return false;
    }
    if (this.description == "" || this.errorText != "") {
      this.errorText = "Description is a required field";
      this.intercom.showToaster(
        "Validation Error",
        "Please fill in all the required fields.",
        TOASTER_TYPES.ERROR
      );
      return false;
    }
    return true;
  }

  public confirmCreateCampaign() {
     if(this.createCampaingClicked){
      return;
    }
    this.createCampaingClicked = true;
    const deviceType =this.intercom.getPersist('selectedPackageVersionId')?.data?.pkgDataRespDTO?.deviceType;
    const version= this.intercom.getPersist('selectedPackageVersionId')?.data?.version;
    if(deviceType==='SCM'){

     const vehicleList = this.intercom.getPersist('selectedVehicle')?.content
     let devices: { deviceIds: number, serialNo: string,version:String }[] = [];
     vehicleList.forEach(vehicle => {
       vehicle.devices.forEach(device => {
        devices.push({
          deviceIds: device.deviceId,
           serialNo: device.serialNo,
           version:version
         });
       });
     });

     
      this.deviceUpdateResourceService.campaignCriteriaCheckUsingPOST(devices as any)
      ?.subscribe({
        next: (response: any) => {

          this.tableData = response.map(device => ({
            'Device Serial': device.deviceSerialNo,
            'Package Version': device?.version,
            'Status': device?.status
          }));
          this.getStatusCount()
          this.getPayLoadScm(response)
          
          const successPopup = this.dialog.open(PopupPocComponent, {
            data: {
              title: "Confirm Campaign Creation",
              description: "Do you want to proceed with campaign creation ?",
              progressTitle: "",
              tableData:this.tableData,
              statusCounts:this.statusCounts,
              showLoading: false,
              showTab:this.showTab,
              showCompleted: false,
              showConfirm: true,
              type:TOASTER_TYPES.TABLE
            },
            disableClose: true,
          });
          successPopup.afterClosed().subscribe((d) => {
            if (d?.data === "success") {
             
              this.createCampaignPayload["title"] = this.campaignName;
              this.createCampaignUsingDevices(this.createCampaignPayload);
            }

            this.createCampaingClicked = false;
          });


        },
          error: (err) => {

          },
        });

    }else{

    if (this.validate()) {
      const successPopup = this.dialog.open(PopupPocComponent, {
        data: {
          title: "Confirm Campaign Creation",
          description: "Do you want to proceed with campaign creation ?",
          progressTitle: "",
          showLoading: false,
          showCompleted: false,
          showConfirm: true,
          type:TOASTER_TYPES.CONFIRMATION
        },
        disableClose: true,
      });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.createCampaignPayload["title"] = this.campaignName;
          this.createCampaignUsingDevices(this.createCampaignPayload);
        }

        this.createCampaingClicked = false;
      });
    }
  }
  }

  getStatusCount(){


    let allowedCount = 0;
    let disallowedCount = 0;
    let rejectCount = 0;
    const allowed  ='ALLOWED'
    const disallowed= 'DISALLOWED'
    const rejected='REJECTED'

    this.tableData.forEach(device => {
      if (device['Status'] === allowed) {
        allowedCount++;
      } else if (device['Status'] === disallowed) {
        disallowedCount++;
      } else if (device['Status'] === rejected) {
        rejectCount++;
      }
    });
    
    this.statusCounts = {
      allowed: allowedCount,
      disallowed: disallowedCount,
      reject: rejectCount
    };

    this.showTab = [
      `Rejected (${rejectCount})`,
    ];

    
  }

  getPayLoadScm(response){
    const allowed  ='ALLOWED'
    const disallowedStatus= 'DISALLOWED'
    const rejectedStatus='REJECTED'
    let rejected=[]
    response.forEach(device => {
      if (device.status === disallowedStatus) {
          Object.keys(this.createCampaignPayload.vehicleHierarchy).forEach(vehicleId => {
              const vehicle = this.createCampaignPayload.vehicleHierarchy[vehicleId];
              Object.keys(vehicle.devices).forEach(deviceId => {
                  if (vehicle.devices[deviceId] === device.deviceSerialNo) {
                      // If found, remove that vehicle from the hierarchy
                      delete this.createCampaignPayload.vehicleHierarchy[vehicleId];
                  }
              });
          });
      }else if(device.status === rejectedStatus){

        
        rejected.push(device.deviceUpdateId)
        
      }
  });
 

  let remainingVehicleIds= [];
  
   remainingVehicleIds = Object.keys(this.createCampaignPayload.vehicleHierarchy);
   remainingVehicleIds = remainingVehicleIds.map(id => parseInt(id, 10));
   this.createCampaignPayload["filterCriteria"] = `{\"vehicle_id\":{\"$in\":[${remainingVehicleIds}]}}`;
   this.createCampaignPayload["deviceUpdateId"]=rejected
   
  }

  public limitTextarea(event: any, maxLength: number, field: string): void {
    const inputText = event.target.value;
    this[field] = event.target.value;
    if (inputText.length > maxLength) {
      event.target.value = inputText.slice(0, maxLength);
      this[field] = event.target.value;
      if (field == "campaignName") {
        this.errorTextCampaign = `Length of text cannot be more than ${maxLength}`;
        return;
      }
      this.errorText = `Length of text cannot be more than ${maxLength}`;
    } else {
      if (field == "campaignName") {
        this.errorTextCampaign = "";
        return;
      }
      this.errorText = "";
    }
  }
}
