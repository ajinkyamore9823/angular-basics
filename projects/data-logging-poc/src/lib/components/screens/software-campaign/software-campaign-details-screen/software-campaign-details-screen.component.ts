import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import {
  BatchDetailResourceService,
  CampaignDataResourceService,
  DeviceUpdateResourceService,
  StatusUpdateResourceService
} from "api-lib-poc";
import {
  IntercomService,
  PaginationComponent,
  PopupComponent,
  UserAuthority,
  TimezoneService,
} from "common-lib";
import { UserAuthorityPaccarPoc } from "projects/common-lib/src/lib/kpit-component/enums/user-authority-paccar-poc";
import { forkJoin, Observable } from 'rxjs';

@Component({
  selector: "lib-soft-campaign-details-screen",
  templateUrl: "./software-campaign-details-screen.component.html",
  styleUrls: [
    "../../common5.scss",
    '../../common-screen.scss',
    "./software-campaign-details-screen.component.scss",
  ],
})
export class SoftwareCampaignDetailsScreenComponent implements OnInit {
  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter();
  @ViewChild('dgnRowPerPage') elPagination: any;
  @ViewChild('snav') snav:any;
  @ViewChild('campDetPage') elCampPagination: any;
  vinUpdateStatusMap = {}
  vinUpdateStatusMapBMS = {};
  vinUpdateTimeMap = {}
  vinUpdateTimeMapBMS = {}
  allVehicleUpdateResponse = [];
  allDeviceUpdateResponse = [];
  results: { id: string, status: 'loading' | 'success' | 'error', data?: any }[] = [];
  orchestrationType: any;
  iD: any;
  exchangeSubscription: any;
  webSocketMessage: any;
  batchId: any;
  webSocketSubscription: any;
  deviceId: any;
  isLoading: boolean = false;
  isLoadingChildData: boolean = false;
  totalData: any;
  pendingDataCalled: boolean = false;
  notPendingDataCalled: boolean = false;
  loadingStatusHistory: boolean = false;
  filteredVehicleDataSource: any[];
  otaStatusHistory: any[];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private timezoneService: TimezoneService,
    private batchDetailsService: BatchDetailResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private campaignResourceService: CampaignDataResourceService,
    private statusUpdateResourceService : StatusUpdateResourceService,
    private intercom: IntercomService
  ) {}
  displayedColumnsSecondTable: string[] = [
    "Name",
    "Batch Number",
    "Vehicle Count",
    "Batch Status",
    "Play",
  ];
  isFadedButton: boolean = false;
  buttonClass: string = "";
  campaignDetails = [];
  secondPackageDetails: any;
  campaignDevices = [];
  otaStatus: string;
  campaignID: any;
  mainContentOptions = {
    createBtn: "",
    tabs: ["Campaign Details"],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    createPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN
  };
  isConfirmationDialogConfirmed: boolean = false;
  clickedBatchIndex: number;
  selectedCustomer: any;
  activeSlide: any;
  batchDetailId: any;
  campaignId: any;
  campaignIds: any[] = [];
  batchDetailIds: any[] = [];
  id: any;
  activeStartButton: any[] = [];
  campaignDataSource = new MatTableDataSource<any>();
  configTableDataSource = new MatTableDataSource<any>();
  configTableDataSource2 = new MatTableDataSource<any>();
  breadcrumb = "Software Campaign Management > Campaign Details";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;
  queueName: any;
  batchDetails: any[] = [];
  exchangeName: string;
  routingKey: string;
  emailId: any = "DO_NOT_BIND_QUEUE@KPIT.COM";
  vehicleDataSource: any = [];
  selectedCampaign: any;

  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;

  deviceData: any = [];

  createdCheckImg = 'img/created_check.png';
  inprogressCheckImg = 'img/inprogress_check.png';
  finishedCheckImg = 'img/finished_check.png';
  activeStausImg = 'img/status_active.svg'

  campaignHistory:any = [
    {
      icon:this.createdCheckImg,
      statusMessage:'Created',
      date:'',
      status:'done'
    },
    {
      icon:this.inprogressCheckImg,
      statusMessage:'Pending for approval',
      date:'',
      status:'active'
    },
]

campaignHistoryMultiple:any = {}

vehicleHistory:any = [
  {
    icon:this.inprogressCheckImg,
    statusMessage:'Pending for approval',
    date:'',
    status:'active'
  },
]

deviceHistory:any = [
  {
    icon:this.inprogressCheckImg,
    statusMessage:'Pending for approval',
    date:'',
    status:'active'
  }
]

vehicleSearchModel:string = '';
sortCondition : any = [];
searchCondition : any = {};


  ngOnInit(): void {
    this.queueName = "DO_NOT_BIND_QUEUE@KPIT.COM";
    this.emailId = "DO_NOT_BIND_QUEUE@KPIT.COM";
    this.intercom.setSelectedModule("software-mgmt");
    this.id = this.activatedRoute.snapshot.paramMap?.get("id");
    this.selectedCustomer = this.intercom.getPersist("selectedCustomer");
    if (this.intercom.getPersist("selectedCampaign")) {
      this.selectedCampaign = this.intercom.getPersist("selectedCampaign");
      this.breadcrumb = `Software Campaign Management > ${this.selectedCampaign?.title}`;
      this.getSecondChildData(this.selectedCampaign["data"].id);
    }

    this.activeSlide = this.mainContentOptions.tabs[0];
  }

  onNewCampaignClicked() {
    this.router.navigateByUrl(
      "/screens/campaign-management/software-new-campaign"
    );
  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  // openConfirmationDialog(title: string, message: string, callback: () => void) {
  //   const dialogRef = this.dialog.open(PopupComponent, {
  //     data: {
  //       title: title,
  //       description: message,
  //       progressTitle: '',
  //       showLoading: false,
  //       showCompleted: false,
  //       showConfirm: true
  //     },
  //     disableClose: true
  //   });

  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (result?.data === 'success') {
  //       callback();
  //     }
  //   });
  // }

  // pauseButtonClicked(data) {
  //   this.iD = data.data.id;
  //   this.iD = "" + bigInt(parseInt(this.iD)).value;
  //   const confirmationMessage = `Are you sure you want to pause this campaign`;
  //   this.openConfirmationDialog('Pause Campaign Confirm', confirmationMessage, () => {
  //     this.pauseCampaignRequestResourceService.pauseCampaignUsingPOST(this.iD)
  //       .subscribe((response: any) => {
  //         this.getAllCampaigns();
  //       });
  //   });
  // }

  // resumeButtonClicked(data) {
  //   this.iD = data.data.id;
  //   this.iD = "" + bigInt(parseInt(this.iD)).value;
  //   console.log("campigncehcl", this.iD)
  //   const confirmationMessage = `Are you sure you want to resume this campaign`;
  //   this.openConfirmationDialog('Resume Campaign Confirm', confirmationMessage, () => {
  //     this.pauseCampaignRequestResourceService.resumeCampaignUsingPOST(this.iD)
  //       .subscribe((response: any) => {
  //         this.getAllCampaigns();
  //       });
  //   });
  // }

  // stopButtonClicked(data) {
  //   this.iD = data.data.id;
  //   this.iD = "" + bigInt(parseInt(this.iD)).value;
  //   const confirmationMessage = `Are you sure you want to stop this campaign`;
  //   this.openConfirmationDialog('Stop Campaign Confirm', confirmationMessage, () => {
  //     this.pauseCampaignRequestResourceService.cancelCampaignUsingPOST(this.iD)
  //       .subscribe((response: any) => {
  //         this.getAllCampaigns();
  //       });
  //   });
  // }

  // onActionButtonClick(event: { element: any, index: number, campaignIds, batchDetailIds, activeStartButton }) {
  //   const { element, index } = event;
  //   const campaignId = this.campaignIds[index];
  //   const batchDetailId = this.batchDetailIds[index];
  //   const activeStatus = this.activeStartButton[index];
  //   const batchDetailIdNum = batchDetailId;
  //   const campaignIdNum = bigInt(campaignId);
  //   if (activeStatus) {
  //     this.batchDetailsService.executeCampaignBatchUsingPOST(batchDetailIdNum, campaignIdNum)
  //       .subscribe((response: any) => {
  //         // this.getSecondChildData(this.id);
  //       });
  //   }
  // }

  BatchRowClickedd(event) {
    if(event.data?.status?.toUpperCase() == 'PENDING' || event.data?.status?.toUpperCase() == 'REJECTED'){
      this.getDevicesForPendingStatus(event.data);
      return;
    }

    this.getDevicesForUpdatedStatus(event.data);
  }

  getPendingBatchData(batchDetailId, campaignId) {
    this.isLoadingChildData = true;
    this.batchDetailId = batchDetailId;
    this.campaignId = +campaignId;
    this.campaignDevices = [];
    let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    this.batchDetailsService
      .getPendingBatchVehiclesUsingPost(payload,batchDetailId,this.campaignId)
      ?.subscribe({
        next: (response: any) => {
          // this.vehicleDataSource.data.forEach((x: any) => {
          this.isLoadingChildData = false;
          if (response.content.length>0) {
            this.vehicleDataSource = response.content.map((vehicle: any) => {
              return {
                "Vin Number": vehicle.vin,
                "Vehicle Status": vehicle.status,
                "Timestamp": this.selectedCampaign?.DATE,
                data:{...vehicle,isExpanded:false}
              };
            });
            this.totalData =response.totalElements
            this.vehicleDataSource = [...this.vehicleDataSource];
            this.PAGES = response.totalPages;
          } else {
            this.isLoadingChildData = false;
            console.error('API response does not contain a "content" array');
          }
          // });
        },
        error: (err) => {
          this.isLoadingChildData = false;
          console.error('API response does not contain a "content" array');
        },
      });
  }

  getCampaignDevices(batchDetailId, campaignId) {
    this.isLoadingChildData = true;
    this.batchDetailId = batchDetailId;
    this.campaignId = +campaignId;
    this.campaignDevices = [];
    let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
    this.deviceUpdateResourceService
      .getByCampaignIdUsingPost(payload,this.campaignId)
      ?.subscribe({
        next: (response: any) => {
          // this.vehicleDataSource.data.forEach((x: any) => {
          //this.isLoadingChildData = false;
          if (response.content.length>0) {
            this.allVehicleUpdateResponse = response.content;
            let vehicleUpdateArray = response?.content.map((vehicle: any) => {return vehicle?.vehicleUpdateId})
            this.getAllVehicelUpdateStatus(vehicleUpdateArray)
            this.totalData=response.totalElements
            this.PAGES=response.totalPages
          } else {
            this.isLoadingChildData = false;
            console.error('API response does not contain a "content" array');
          }
          // });
        },
        error: (err) => {
          this.isLoadingChildData = false;
          console.error('API response does not contain a "content" array');
        },
      });
  }

  getAllVehicelUpdateStatus(vehicleUpdateIds:any){
    vehicleUpdateIds.forEach((id)=>{
      let updateObj = {
        'vehicleUpdateId' : id,
      }
      if(this.selectedCampaign?.targetType == 'BMS'){
        this.getLatestBMSStatus(updateObj);
        this.getLatestStatus(updateObj);
      }
      else{
        this.getLatestStatus(updateObj);
      }
    })
 }

 getLatestBMSStatus(obj){
  this.statusUpdateResourceService.getLatestBMSStatusHistoryUsingGET('INTERNAL', obj?.vehicleUpdateId).subscribe({next:(response)=>{
    this.vinUpdateStatusMapBMS[obj?.vehicleUpdateId] = response?.updateStatus;
    this.vinUpdateTimeMapBMS[obj?.vehicleUpdateId] = response?.statusOn;
    this.updateVehicleData();
  },
    error:(error)=>{
      console.error(error);
    }
  })
 }

 getLatestStatus(obj){
  this.statusUpdateResourceService.getLatestStatusHistoryUsingGET('INTERNAL', obj?.vehicleUpdateId).subscribe({next:(response)=>{
    this.vinUpdateStatusMap[obj?.vehicleUpdateId] = response?.updateStatus;
    this.vinUpdateTimeMap[obj?.vehicleUpdateId] = response?.statusOn;
    this.updateVehicleData();
  },
  error:(error)=>{
    console.error(error);
  }
})
 }

  private updateVehicleData() {
    this.vehicleDataSource = this.allVehicleUpdateResponse.map((vehicle: any) => {
      return {
        "Vin Number": vehicle.vin,
        "Update Status": this.selectedCampaign?.targetType == 'BMS'? this.vinUpdateStatusMapBMS[vehicle?.vehicleUpdateId]
        :this.vinUpdateStatusMap[vehicle?.vehicleUpdateId],
        "Timestamp": this.timezoneService.formatDateToString(
          this.selectedCampaign?.targetType == 'BMS'?this.vinUpdateTimeMapBMS[vehicle?.vehicleUpdateId]
          :this.vinUpdateTimeMap[vehicle?.vehicleUpdateId]),
        data: { ...vehicle, isExpanded: false }
      };
    });
    this.vehicleDataSource = [...this.vehicleDataSource];
    this.isLoadingChildData = false;
  }

  getSecondChildData(id) {
    id = +id;
    this.vehicleDataSource=[]
    this.batchDetailsService
      .getBatchDetailsByCampaignIdUsingGET(id, this.emailId)
      ?.subscribe((batchDetails: any[]) => {
        this.campaignIds = batchDetails.map((item) => item.campaignId);
        this.batchDetailIds = batchDetails.map((item) => item.batchId);
        this.activeStartButton = batchDetails.map(
          (item) => item.activeStartButton
        );
        this.campaignDataSource.data.forEach((x: any) => {
          x.children2 = batchDetails.map((item: any) => {
            return {
              Name: item.batchName,
              "Batch Number": item.batchNo,
              "Vehicle Count": item.deviceCount,
              "Batch Status": item.status,
               Actions: "",
            };
          });
        });
        if (
          batchDetails[0].status === "pending" ||
          batchDetails[0].status === "rejected"
        ) {
          this.pendingDataCalled = true;
          this.getPendingBatchData(
            batchDetails[0].batchDetailId,
            batchDetails[0].campaignId
          );
        } else {
          this.notPendingDataCalled = true;
          this.getCampaignDevices(
            batchDetails[0].batchDetailId,
            batchDetails[0].campaignId
          );
        }
      });
  }

  onPrevClick() {
    if (this.selectedCampaign && this.selectedCampaign.hasOwnProperty('componentName')) {
      this.router.navigateByUrl("/screens/campaign-management/ota-software-tcu");
    this.intercom.setPersist("selectedCampaign", "");
    }else{
      this.router.navigateByUrl("/screens/campaign-management/software-list");
      this.intercom.setPersist("selectedCampaign", "");

    }
    
  }

  resetPagination() {
    this.vehicleDataSource = PaginationComponent.processPages(
      this.totalData,
      this.PAGES,
      this.PER_PAGE
    );
    this.CURR_PAGE = 1;
    this.PAGES = this.vehicleDataSource?.length;
    if (this.elPagination) {
      this.elPagination?.resetPage();
    }
  }

  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value; 
    this.CURR_PAGE = 1; 
    this.getSecondChildData(this.selectedCampaign["data"].id);
    this.elCampPagination?.resetPage();
    }
    
    afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getSecondChildData(this.selectedCampaign["data"].id); 
    }


  // get devices for pending status vehicles
  getDevicesForPendingStatus(vehicle) {
    this.batchDetailsService?.getPendingBatchVehicleDevicesUsingGET(
        this.batchDetailId,
        this.campaignId,
        vehicle.vehicleId
      )?.subscribe({
        next: (response) => {

          this.deviceData = response.content.map((device) => {
            return {
              "Device Sr No.": device?.serialNo,
              "Device Type": this.selectedCampaign?.data?.deviceType,
              "OTA Status": device?.status,
              "Timestamp": this.selectedCampaign?.DATE,
              data:{...device}
            };
          });
        },
        error: (err) => {
          console.error(err);
        },
      });
  }


  // get devices for updated status vehicles
  getDevicesForUpdatedStatus(vehicle) {
    this.deviceUpdateResourceService?.getByVehicleIdUsingGET?.(vehicle?.vehicleUpdateId)?.subscribe({
        next: (response) => {
          this.deviceData = response.content.map((device) => {
            return {
              "Device Sr No.": device?.deviceSerialNo,
              "Device Type": device?.deviceType,
              "OTA Status": device?.deviceType === 'BMS' ? (device?.updateStatus ?? '-') : (this.vinUpdateStatusMap[device?.vehicleUpdateId] ?? '-'),
              "Timestamp": this.timezoneService.formatDateToString(this.vinUpdateTimeMap[device?.vehicleUpdateId]),
              "Service Code": device?.serviceCode,
              "NRC Code": device?.nrcCode,
              data: {...device}
            };
          });
        },
        error: (err) => {
          console.error(err);
        },
      });
  }


  /**
   * This function is called when the user clicks on the campaign status button.
   *
   * If the campaign status is "Rejected", it updates the UI accordingly.
   *
   * If the notPendingDataCalled flag is set to true, it calls the functions to get the campaign history, vehicle history and device history.
   *
   * If notPendingDataCalled is false, it updates the date in the campaign history to the date of the campaign.
   *
   * Finally, it toggles the sidenav open or closed.
   */
  statusClicked(data){
    if(this.selectedCampaign["status"]?.toLowerCase() == "rejected"){
      this.campaignHistory[1].icon = this.finishedCheckImg;
      this.campaignHistory[1].statusMessage = "REJECTED";
      this.vehicleHistory[0].icon = this.finishedCheckImg;
      this.vehicleHistory[0].statusMessage = "REJECTED";
      this.deviceHistory[0].icon = this.finishedCheckImg;
      this.deviceHistory[0].statusMessage = "REJECTED";
    }
    if(this.notPendingDataCalled){
      this.loadingStatusHistory = true;
      this.getCombinedOTAStatus(data);
    }
    else{
      this.campaignHistory[0].date = this.selectedCampaign["DATE"];
    }
    this.snav.toggle();
  }

  /**
   * This function returns the height of a given history category
   *
   * It calculates the height by multiplying the number of items in the category minus 1
   * by the height of a single item (43px), and then converts the result to a string in pixels.
   *
   * @param historyCategory The category of history to get the height of
   * @returns The height of the given history category in pixels as a string
   */
  getHeight(historyCategory){
    return (43 * (historyCategory.length-1))  + 'px';
  }

  /**
   * This function returns the campaign history.
   *
   * It subscribes to the getStatusHistoryUsingGET API of the campaignResourceService and
   * for each item in the response, it adds an object to the campaignHistory array.
   *
   * The object contains the icon of the status, the status message, the date of the status,
   * and the status itself.
   *
   * If the status is "FINISHED", it sets the icon to the finishedCheckImg,
   * if it is the last item in the response, it sets the status to "active",
   * otherwise, it sets the status to "done".
   */
  getCampaignHistory(){
    this.campaignHistory= [];

    this.campaignResourceService?.getStatusHistoryUsingGET?.(this.campaignId)?.subscribe({
      next: (response) => {
        response.forEach((data,i)=>{
          if(data.update_status.toLowerCase() == "finished"){
            // If the status is "FINISHED", set the icon to the finishedCheckImg
            this.campaignHistory.push({
              icon:this.finishedCheckImg,
              statusMessage:data.update_status,
              date: this.timezoneService.formatDateToString(data?.status_on),
              status:'active'
            });
          }
         else if(i == response.length-1){
            // If it is the last item in the response, set the status to "active"
            this.campaignHistory.push({
              icon:this.inprogressCheckImg,
              statusMessage:data.update_status,
              date: this.timezoneService.formatDateToString(data?.status_on),
              status:'active'
            });
          }
          else{
            // Otherwise, set the status to "done"
            this.campaignHistory.push({
              icon:this.createdCheckImg,
              statusMessage:data.update_status,
              date: this.timezoneService.formatDateToString(data?.status_on),
              status:'done'})
          }
        })
      },
      error: (err) => {
        console.error(err);
      },
    })
  }
  /**
   * Retrieves the history of a vehicle
   * @param vehicleData The vehicle data that contains the vehicle update id
   */
  getVehicleHistory(vehicleData){
    this.vehicleHistory = [];
    this.deviceUpdateResourceService?.getVehicleStatusHistoryUsingGET(vehicleData?.vehicleUpdateId)?.subscribe?.({
      next: (response) => {
        response.forEach((data,i)=>{
          if(i == response.length-1){
            /**
             * If it is the last item in the response, set the status to "active"
             */
            this.vehicleHistory.push({
              icon:this.inprogressCheckImg,
              statusMessage:data.update_status,
              date: this.timezoneService.formatDateToString(data?.status_on),
              status:'active'
            });
            return;
          }

          /**
           * Otherwise, set the status to "done"
           */
          this.vehicleHistory.push({
            icon:this.createdCheckImg,
            statusMessage:data.update_status,
            date: this.timezoneService.formatDateToString(data?.status_on),
            status:'done'})

        })
      },
      error: (err) => {
        console.error(err);
      },
    })
  }

  /**
   * Retrieves the history of a device's status updates
   *
   * @param deviceData - The device object that contains the device update id
   *
   * This method makes a GET request to the API to retrieve the status history of a device.
   * The response is then looped through and the status history is added to the component's deviceHistory array.
   * The last item in the array is marked as "active" and the rest are marked as "done".
   * If there is an error, a console error is logged.
   */
  getDeviceHistory(deviceData){
    this.deviceHistory = [];
    this.deviceUpdateResourceService?.getStatusHistoryUsingGET(deviceData?.deviceUpdateId)?.subscribe({
      next: (response) => {
        response.forEach((data,i)=>{
          if(i == response.length-1){
            this.deviceHistory.push({
              icon:this.inprogressCheckImg,
              statusMessage:data.update_status,
              date: this.timezoneService.formatDateToString(data?.status_on),
              status:'active'
            });
            return;
          }

          this.deviceHistory.push({
            icon:this.createdCheckImg,
            statusMessage:data.update_status,
            date: this.timezoneService.formatDateToString(data?.status_on),
            status:'done'})

        })
        this.loadingStatusHistory = false;
      },
      error: (err) => {
        console.error(err);
        this.loadingStatusHistory = false;
      }
    })
  }


 /**
   * Retrieves the history of a vehicle & device's status updates
   *
   * @param data : selected campaign data that contains device type details, device update id, vehicle update id
   *
   * This method makes a GET request to the API to retrieve the status history of a vehicle/device.
   * The response is then looped through and the status history is added to the component's campaign history array.
   *
   * If there is an error, a console error is logged.
   */
  getCombinedOTAStatus(datawithId:any,updateTable = false){
    this.campaignHistory = [];
    //Fetching Vehicle/TCU Level Status
    this.statusUpdateResourceService.getCombinedStatusHistoryUsingGET('INTERNAL', datawithId?.vehicleUpdateId,datawithId?.deviceUpdateId).subscribe({
      next : (response : any) =>{
        this.campaignHistoryMultiple[datawithId?.deviceUpdateId] = [];
        //Pushing Vehicle/TCU Level Status
        response.forEach((data,i)=>{
          this.campaignHistoryMultiple[datawithId?.deviceUpdateId].push({
            icon:this.createdCheckImg,
            statusMessage:data.updateStatus,
            date: this.timezoneService.formatDateToString(data?.statusOn),
            status:'done'})
        })
        this.campaignHistory = this.campaignHistoryMultiple[datawithId?.deviceUpdateId];
          if(this.campaignHistory.length > 0){
            this.campaignHistory[this.campaignHistory.length - 1]['icon'] = this.activeStausImg;
          }
            this.loadingStatusHistory = false;
      },
      error: (err)=>{
        console.error(err);
        this.loadingStatusHistory = false;
      },
    })
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
   
    if (text) {
      if(text.length>=3){
      const event = { vin: text }
      this.onSearchTriggerClicked(event)
    }
    } else {
      const event = { vin: null }
      this.onSearchTriggerClicked(event)
    }

  }


  onSortTriggerClicked(event: any) {
    this.sortCondition = this.transformSortingObject(event)
    this.getSecondChildData(this.selectedCampaign["data"].id);
  }
  onSearchTriggerClicked(event: any) {
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;
    this.getSecondChildData(this.selectedCampaign["data"].id);
    this.elCampPagination?.resetPage();
  }
  transformSearchPayload(source) {
    let transformed = {};
    let skipSearch = ["campaignType", "contentType", "otaCampaignType", "priority"]
    Object.keys(source).forEach(key => {
      if (skipSearch.indexOf(key) === -1) {
        if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
          transformed[key] = { field: key, value: source[key] };
        }
      }
    });
    return transformed;
  }
  transformSortingObject(source) {
    if (source?.direction !== null && source?.direction !== undefined && source?.direction !== "") {
      const field = ["rejected", "pending"].includes(this.selectedCampaign["status"]?.toLowerCase())
        ? "vehicleId"
        : "vehicleUpdateId";
      return [{
        direction: source.direction, // Keep direction value as is
        field: field
      }];
    } else {
      return [{ direction: "desc", field: "createdOn" }];
    }
  }

}