import { Component, OnInit, Pipe, PipeTransform, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignDataResourceService, DeviceSoftwareUpdateControllerService, DeviceUpdateResourceService, GeocodingService, PackageCreationResourceService, PackageVersionResourceService, StatusUpdateResourceService,CustomerApprovalControllerService, VehicleSignalDataDTO1, PackageVersionSearchParamDTO, VehicleResourceService } from 'api-lib-poc';
import { ApprCampReqDTO } from 'api-lib-poc/model/apprCampReqDTO';
import { CampaignApprovalReqDTO } from 'api-lib-poc/model/campaignApprovalReqDTO';
import { ControlStyle } from 'azure-maps-control';
import { IntercomService, MenuService, PopupComponent, UserAuthority, TimezoneService, TOASTER_TYPES, UserPermissionService, LocalStorageService, PopupPocComponent } from 'common-lib';
import { PaginationComponent } from 'common-lib';
import { event } from 'jquery';
import { NgxSpinnerService } from 'ngx-spinner';
// import { error } from 'console';
// import { assetUrl } from 'projects/campaign-management-lib/src/lib/pipes/asset-url';
import { forkJoin } from 'rxjs';
import { campaignManagementTabs } from '../../../enums/campaign-management-tabs';
import { SelectionModel } from '@angular/cdk/collections';
import { UserAuthorityPaccarPoc } from 'common-lib';
declare var bigInt;

@Pipe({ name: 'assetUrl' })
export class AssetUrlPipe implements PipeTransform {
  transform(value: string): string {
    return assetUrl(value);
  }
}

function assetUrl(url: string): string {
  // @ts-ignore
  const publicPath = __webpack_public_path__;
  const publicPathSuffix = publicPath.endsWith('/') ? '' : '/';
  const urlPrefix = url.startsWith('/') ? '' : '/';

  return `${publicPath}${publicPathSuffix}assets${urlPrefix}${url}`;
}

@Component({
  selector: 'lib-ota-software-tcu',
  templateUrl: './ota-software-tcu.component.html',
  styleUrls: ['./ota-software-tcu.component.scss']
})
export class OtaSoftwareTcuComponent {


  clickedRow: any;
  softwareTcuCounts: any = {};
  OtaTcuDataSource: any[];
  sortCondition: any = [];
  searchCondition: any = {};
  userType: any;
  totalRecords: number;
  relaseNotePopupOpen: boolean = false;
  childTableData = []
  accordianTable: boolean=false
  selectedSearchCriteria: string="vin"
  user: any;
    constructor(private router: Router,
      private timezoneService: TimezoneService,
      public campaignResourceService: CampaignDataResourceService,
      private intercom: IntercomService, public dialog: MatDialog,
      private geocoding:GeocodingService,
      private spinnerService: NgxSpinnerService,
      private packageCreationResourceService: PackageCreationResourceService,
      private deviceSoftwareUpdateControllerService:DeviceSoftwareUpdateControllerService,
      private statusUpdateResourceService : StatusUpdateResourceService,
      private deviceUpdateResourceService : DeviceUpdateResourceService,
      private userPermissionService:UserPermissionService,
      private customerApprovalControllerService:CustomerApprovalControllerService,
      private vehicleResourceService:VehicleResourceService,
      private localStorageService: LocalStorageService,
      ) { }
     @ViewChild('snav') snav:any;
     @ViewChild('otaTcu') elPagination: any
     @ViewChild('otaclear') elClearSearch: any
     vinUpdateStatusMap = {}
    packageDataSource = new MatTableDataSource<any>();
    softwateTcuDataSource = new MatTableDataSource<any>();
    filteredCampaignDataSource: any;
    tcuCampaignDetails = [];
    loadingData: boolean = true;
    totalTcuCampaign = 0;
    isSelected: boolean = false;
    campaignId: any;
    isFetchingData: boolean = true;
    breadcrumb = "OTA Software Updates > TCU"

    tabOptions = {
      tabs: []
    }
    activeTab:string
    selectedCustomer: any;
    PAGES = 1;
    PER_PAGE = 10;
    CURR_PAGE = 1;
    selectedLabel:string='Current Status'
    campaignSearchModel: string = '';
    selectedPageSize: number;
    pageSizeOptions = [
    ];

   isboth: boolean=true
   isenabled: boolean=true
   isdisabled: boolean =true

    // campaignOptions = [
    //   {
    //     key: "OTA-TCU",
    //     value: 'OTA-TCU',
    //     selected: true
    //   },

    //   {
    //     key: "Current Version",
    //     value: 'Current Version',
    //     selected: true
    //   },
    //   {
    //     key: "Next Version",
    //     value: 'Next Version',
    //     selected: true
    //   },
    //   {
    //     key: "Campaign Name",
    //     value: 'Campaign Name',
    //     selected: true
    //   },
    //   {
    //     key: "Release Notes",
    //     value: 'Release Notes',
    //     selected: true
    //   },
    //   {
    //     key:'Current Status',
    //     value:'Current Status',
    //     selected:true
    //   },
    //   {
    //     key: "Last Modified on",
    //     value: 'Last Modified on',
    //     selected: true
    //   },
    //   {
    //     key: "Status History",
    //     value: 'Status History',
    //     selected: true
    //   }
    // ];

    campaignOptions=[]
    tcuCols = ['OTA-TCU','Current Version', 'Next Version', 'Campaign Name',
    'Release Notes', 'Current Status', 'Last Modified on','Status History'];

    scmcols=['OTA-TCU','Current Version', 'Next Version', 'Campaign Name', 'Approval Type',
      'Release Notes','Current Status','Progress'];


    SCM_TAB=campaignManagementTabs.SCM_TAB
    TCU_TAB=campaignManagementTabs.TCU_TAB
    displayedCols:any;
    createPermission: string = UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN;
    loadingStatusHistory:boolean=false
    autoApproveChecked:string
    componentName:string='OTA-TCU'
    newArray=[]
    approveEnable=true
    isSelectedAll=false
    isUnCheck=false
    isShowHeaderCheckBox=false
    selectedCampaign
    createdCheckImg = 'img/created_check.png';
  inprogressCheckImg = 'img/inprogress_check.png';
  finishedCheckImg = 'img/finished_check.png';
  activeStausImg = 'img/status_active.svg'
  TCU_PERMISSION=UserAuthorityPaccarPoc.OTA_Software.VIEW_TCU
  SCM_PERMISSION=UserAuthorityPaccarPoc.OTA_Software.VIEW_SCM
  customerApproval=UserAuthorityPaccarPoc.OTA_Software.CUSTOMER_Approval
  autoApprovalEnabledCount:number=0
  autoApprovalDisabledCount:number=0
  toggleStatus:string
  notPendingDataCalled: boolean = true;
  currentStatus:any
  approvalStatus:any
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

headerFieldsByUserType = {
  'Accelera': ["filter","select","vin","currentVersion","nextVersion","latestCampaignTitle","autoApprovalStatus","releaseNotes","currentStatus","progress"],
  'OEM': ["filter","select","vin","currentVersion","nextVersion","autoApprovalStatus","releaseNotes","currentStatus","progress"],
  'Dealer': ["filter","select","vin","currentVersion","nextVersion","autoApprovalStatus","releaseNotes","currentStatus","progress"],
  'Fleet': ["filter","select","vin","currentVersion","nextVersion","autoApprovalStatus","releaseNotes","currentStatus","progress"]
};

customColumns: any = []

customTcuColumns: any = [
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "vin", header: "OTA-TCU", customTemplate: 'OTA-TCU',componentName:'OTA-TCU',sortable: true, searchable: true ,visible: true,width:'280px'},
    { field: "currentVersion", header: "Current Version", sortable: true, searchable: true ,visible: true,},
    { field: "nextVersion", header: "Next Version", sortable: true, searchable: true ,visible: true,},
    { field: "campaignName", header: "Campaign Name",customTemplate: 'navi-link', sortable: true, searchable: true ,visible: true,},
    { field: "releaseNotes", header: "Release Notes",customTemplate: 'release-notes', sortable: false, searchable: false ,visible: true,},
    { field: "currentStatus", header: "Current Status", sortable: true, searchable: true ,visible: true,},
    { field: "statusOn", header: "Last Modified on", sortable: true, searchable: false ,visible: true,},
    { field: "statusHistory", header: "Status History",customTemplate: 'status-history', sortable: false, searchable: false ,visible: true,},
  ];


  customScmColumns: any = [
      { field: "filter" ,customTemplate: 'select-checkbox',visible: true, width: '60px',padding:'15px'},
      { field: "select",visible: true, width: '80px'},
      { field: "vin", header: "OTA-TCU",customTemplate: 'OTA-TCU',componentName:'OTA-SCM',sortable: true, searchable: true ,visible: true,width:'260px'},
      { field: "currentVersion", header: "Current Version (V1)", sortable: true, searchable: true ,visible: true,width:'134px'},
      { field: "nextVersion", header: "Next Version (V2)", sortable: true, searchable: true ,visible: true,width:'120px'},
      { field: "latestCampaignTitle", header: "Campaign Name",customTemplate: 'navi-link', sortable: true, searchable: true ,visible: true,width:'180px'},
      { field: "autoApprovalStatus", header: "Approval Type", sortable: false, searchable: false ,visible: true,width:'190px'},
      { field: "releaseNotes", header: "Release Notes",customTemplate: 'release-notes', sortable: false, searchable: false ,visible: true,width:'110px'},
      { field: "currentStatus", header: "Current Status", sortable: true, searchable: true ,visible: false},
      { field: "progress", header: "Progress",customTemplate: 'progress', sortable: false, searchable: false ,visible: true, width:'450px'},

   ];

    selection = new SelectionModel<VehicleSignalDataDTO1>(true, []);


    ngOnInit(): void {
       this.intercom.setSelectedModule("OTA-updates")
      const userData = this.localStorageService.getItem('userData'); // Assuming userData is stored in local storage
      if (userData) {
        this.user = JSON.parse(userData);
      }
      
      if(this.userPermissionService.checkAuthority(this.TCU_PERMISSION)){
        this.tabOptions.tabs.push(campaignManagementTabs.TCU_TAB);
      }
      if(this.userPermissionService.checkAuthority(this.SCM_PERMISSION)){
        this.tabOptions.tabs.push(campaignManagementTabs.SCM_TAB);
      }

      this.selectedCampaign = this.intercom.getPersist("selectedCampaign");
      this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
      this.userType = this.intercom.getPersist("userData")?.userType || '';
      this.activeTab=this.tabOptions.tabs[0]
      this.afterTabSelected(this.activeTab)
      // this.spinnerService.show()
    }


    onNewCampaignClicked() {
      this.router.navigateByUrl("/screens/data-logging/software-new-campaign");
    }

  afterTabSelected(label) {
    this.activeTab = label;
    this.selectedLabel = 'Current Status'
    this.selectedSearchCriteria="vin"
    this.currentStatus = {}
    this.elClearSearch?.afterTabClearFilters();
    this.CURR_PAGE = 1;
    this.PER_PAGE = 10;

  this.elPagination?.resetPage(); 
    if (this.activeTab === campaignManagementTabs.TCU_TAB) {
      this.customColumns = this.customTcuColumns
      this.componentName = 'OTA-TCU'
      this.accordianTable = false
      this.CURR_PAGE = 1
      this.displayedCols = this.tcuCols
      this.displayedCols = [...this.displayedCols]
      this.softwateTcuDataSource.data = [];
      this.OtaTcuDataSource = []
      this.sortCondition = [{ direction: "desc", field: "statusOn" }];
      this.searchCondition = {};
      this.getCurrentStatusList()
      this.getOtaSofwareList();


    }
    if (this.activeTab === campaignManagementTabs.SCM_TAB) {
      if(this.user?.companyLevel){
        this.customColumns = [...this.getColumnsForUserTypeByHeader(this.user?.companyLevel)]
      }
      this.accordianTable = true
      //this.customColumns = this.customScmColumns
      this.componentName = 'OTA-SCM'
      this.CURR_PAGE = 1
      this.displayedCols = this.scmcols
      this.displayedCols = [...this.displayedCols]
      this.softwateTcuDataSource.data = [];
      this.OtaTcuDataSource = []
      this.sortCondition = [];
      this.searchCondition = {};
      //this.softwateTcuDataSource.data = [...this.softwateTcuDataSource.data];
      this.getCurrentStatusList()
      this.getOtaSofwareList()

    }


  }

  campaignRowClicked(event) {
    if (event.title != '-') {
      this.clickedRow = event;
      this.intercom.setPersist('selectedCampaign', event);
      this.router.navigateByUrl(`/screens/data-logging/software-details/${event.data.id}`);
    }
  }
    

    getCurrentStatusList(){
     this.campaignOptions=[]
      this.deviceSoftwareUpdateControllerService.getDistinctCurrentStatusesUsingGET().subscribe({
        next : (response : any) =>{

         this.campaignOptions = response.map(x => {
          return {
            "key":x,
            "value":x
          }
        });
        },
        error: (err)=>{

        },
      })


    }

    getAllOtaSofware(){
      this.isFetchingData = true;

   if(this.activeTab===campaignManagementTabs.TCU_TAB){
    let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
      this.deviceSoftwareUpdateControllerService.getOTASoftwareTCUDataByFilterUsingPOST(payload,this.userType,this.currentStatus?.status,this.selectedCustomer.customerId)?.subscribe({
          next:(x: any) => {
            this.isFetchingData = false;
            if(!x.content.length){
              this.OtaTcuDataSource=[]
              this.PAGES=1
              return;
            }
            this.OtaTcuDataSource = x.content.map(x => {
              return {
                 data: { id: x?.campaignId,deviceUpdateId:x?.deviceUpdateId,vehicleUpdateId:x?.vehicleUpdateId,pkgVersionId:x?.pkgVersionId,deviceTypeId:x?.deviceTypeId,vehicleType:x?.vehicleType,deviceType:x?.deviceType},
                "vin":[x.macId,x.ssn,x.vin],
                "currentVersion": x.currentVersion,
                "nextVersion": x.nextVersion,
                "campaignName": x?.campaignName? x.campaignName:'-',
                "releaseNotes": x?.campaignName? x.campaignName:'-',
                "currentStatus": x.currentStatus,
                "statusOn": this.timezoneService.formatDateToString(x.statusON),
                "statusHistory":'',
                "title":x?.campaignName? x.campaignName:'-',
                "description":x.campaignDescription,
                "campaignStatus":x.campaignStatus,
                "createdBy" :x.campaignCreatedBy,
                "createdOn":this.timezoneService.formatDateToString(x.campaignCreatedAt),
                "componentName":'OTA-SCM',
                "activeTab":this.activeTab

              }
            });
            this.PAGES = x.totalPages;
            this.totalTcuCampaign = x.totalElements;
            this.spinnerService.hide()
          },
          error:(error) => {
            this.isFetchingData = false;
            this.PAGES = 5;
            this.spinnerService.hide()
            console.error("Error fetching campaign data:", error);
          },
          complete:()=>{
            this.spinnerService.hide()
            this.isFetchingData = false;
          }
        },


        );
      }else{
        let payload = {"filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
        this.deviceSoftwareUpdateControllerService.getSCMCAndBMSCampaignDetailsUsingPOST(payload,this.approvalStatus?.flag, null, this.userType, null, this.selectedCustomer.customerId)?.subscribe({
          next:(x: any) => {
            this.isFetchingData = false;
            if(!x.content.length){
              this.OtaTcuDataSource=[]
              return;
            }

            this.OtaTcuDataSource = x.content.map(x => {
              return {
                data: { id: x?.latestCampaignId,pkgVersionId:x?.versionId,deviceUpdateId:x?.deviceUpdateId,vehicleType:x?.vehicleType,deviceType:x?.deviceTypes,vehicleId:x?.vehicleId},
                "filter": '',
                "vin": [x.ssn,x.vin,x.marketingName],
                "currentVersion": x.currentVersion,
                "nextVersion": x.nextVersion,
                "latestCampaignTitle": x?.latestCampaignTitle? x.latestCampaignTitle:'-',
                "releaseNotes": x?.latestCampaignTitle? x.latestCampaignTitle:'-',
                "progress":x.currentStatus,
                "currentStatus": x.currentStatus,
                "title":x?.latestCampaignTitle? x.latestCampaignTitle:'-',
                "description":x.campaignDescription,
                "status":x.campaignStatus,
                "createdBy" :x.campaignCreatedBy,
                "createdOn":this.timezoneService.formatDateToString(x.campaignCreatedAt),
                'isApproved':x.autoApprovalStatus,
                "autoApprovalStatus": x.autoApprovalStatus === true ? 'Enabled' : (x.autoApprovalStatus === null ? '-' : 'Disabled'),
                "componentName":'OTA-SCM',
                "activeTab":this.activeTab

                // "isSelected": false,
              }
            });

            this.PAGES = x.totalPages;
            this.totalRecords=x.totalElements
            this.intercom.setPersist('totalRecords', x.totalElements);
            if(this.isSelectedAll){
              this.checkSelectedAll()
            }
            this.checkAutoApproveStatus()
            this.checkToggleStatus()

            this.spinnerService.hide()
          },
          error:(error) => {
            this.isFetchingData = false;
            this.spinnerService.hide()
            console.error("Error fetching campaign data:", error);
          },
          complete:()=>{
            this.spinnerService.hide()
            this.isFetchingData = false;
          }
        },


        );
      }
    }




    checkAutoApproveStatus(){

      let approvalTypes = [];

      this.selection.selected.forEach(item => {
          approvalTypes.push(item['autoApprovalStatus']);

          });


  if(approvalTypes.length>0){
      if (approvalTypes.includes("Disabled") && approvalTypes.includes("Enabled")) {
        this.isboth = true;
        this.isenabled = false;
        this.isdisabled = false;
        this.approveEnable=false
    }

     else if (approvalTypes.includes("Enabled")) {
      this.isenabled = true;
      this.approveEnable=false
      this.isdisabled = false;
      this.isboth = false;
    } else if (approvalTypes.includes("Disabled")) {
      this.isenabled = false;
      this.isdisabled = true;
      this.approveEnable=false
      this.isboth = false;
    }
  }else{

    this.isenabled = true;
    this.isdisabled = true;
    this.approveEnable=true

  }

  if (approvalTypes.includes("Disabled")) {
   this.approveEnable=false
  }

    }

      onReleaseNoteClicked(event:any){
        // this.intercom.showToaster('Release Notes', 'Please enter valid data for input fields', TOASTER_TYPES.SUCCESS);
        if(event.data.pkgVersionId !== undefined && event.data.pkgVersionId !== null && event.data.pkgVersionId !== "NA" ){
          this.packageCreationResourceService.getPackageVersionByIdV3UsingGET(parseInt(event.data.pkgVersionId)).subscribe((data:any)=>{
            let swDescirption = ""
            let releaseNote = data?.releaseNote.replace(/,/g, "\r\n");
            let editedDate = data?.updatedAt || data?.createdAt;


            let dialogRef;
           if(!this.relaseNotePopupOpen){
            this.relaseNotePopupOpen = true;
            dialogRef = this.dialog.open(PopupPocComponent, {
              data: {
                title: 'Release Notes',
                description: releaseNote,
                editedDate:this.timezoneService.formatDateToString(editedDate),
                editedBy:data?.updatedBy || data?.createdBy,
                type:TOASTER_TYPES.NOTES
              }
            });
           }

            dialogRef.afterClosed().subscribe(()=>{
              console.log("popup closed");
              this.relaseNotePopupOpen = false;
            })
          },(error)=>{
            this.intercom.showToaster('Failed', 'Unable to get release notes for the selected software pacakge.', TOASTER_TYPES.ERROR);
          })
        }else{
          this.intercom.showToaster('Failed', 'Unable to get release notes for the selected software pacakge.', TOASTER_TYPES.ERROR);
        }
      }

      onReleaseNoteChildClicked(event){


      }



      onStatusHistoryClicked(data:any){
        //  if(this.selectedCampaign["CAMPAIGN STATUS"]?.toLowerCase() == "rejected"){
        //   this.campaignHistory[1].icon = this.finishedCheckImg;
        //   this.campaignHistory[1].statusMessage = "REJECTED";
        //   this.vehicleHistory[0].icon = this.finishedCheckImg;
        //   this.vehicleHistory[0].statusMessage = "REJECTED";
        //   this.deviceHistory[0].icon = this.finishedCheckImg;
        //   this.deviceHistory[0].statusMessage = "REJECTED";
        // }
        if(this.notPendingDataCalled){
          this.loadingStatusHistory = true;
          //this.getCampaignHistory();
          //this.getVehicleHistory(data);
          //this.getDeviceHistory(data);
         this.getCombinedOTAStatus(data);
        }
        else{
          this.campaignHistory[0].date = this.selectedCampaign["DATE"];
        }
        this.snav.toggle();

      }


      getCombinedOTAStatus(data:any,updateTable = false){
        this.campaignHistory = [];
        console.log(data);
        //Fetching Vehicle/TCU Level Status
        this.statusUpdateResourceService.getStatusHistoryUsingGET(this.activeTab,null, 'INTERNAL', data?.data?.vehicleUpdateId).subscribe({
          next : (response : any) =>{
            //Pushing Vehicle/TCU Level Status
            response.forEach((data,i)=>{
              if(data?.update_status !== null){
                this.campaignHistory.push({
                  icon:this.createdCheckImg,
                  statusMessage:data.update_status,
                  date: this.timezoneService.formatDateToString(data?.status_on),
                  status:'done'})
              }
            })
            //Fetching Device Level Status
            this.statusUpdateResourceService.getStatusHistoryUsingGET(this.activeTab,data?.data?.deviceUpdateId, 'INTERNAL', null).subscribe({
              next:(resp: any)=>{
                resp.forEach((data,i)=>{
                  if(data?.update_status !== null){
                    //Pushing Device Level Status
                    this.campaignHistory.push({
                      icon:this.createdCheckImg,
                      statusMessage:data.update_status,
                      date: this.timezoneService.formatDateToString(data?.status_on),
                      status:'done'})
                  }
                })
                console.log("Combined Campaign History", this.campaignHistory)
              // Create a Map to store the latest object for each statusMessage
              const latestObjectsMap = new Map();
              // Iterate through the array and simultaneously filter and maintain descending order
              this.campaignHistory.forEach(item => {
                  const current = latestObjectsMap.get(item.statusMessage);
                  // Add or update if the current item is more recent
                  if (!current || new Date(item.date) > new Date(current.date)) {
                      latestObjectsMap.set(item.statusMessage, item);
                  }
              });
              this.campaignHistory = Array.from(latestObjectsMap.values());
                //Sorting OTA Status since two separate status are combined into one array
                this.campaignHistory = this.campaignHistory.sort((a, b) => {
                  const dateA = new Date(a.date);
                  const dateB = new Date(b.date);
                  return dateA.getTime() - dateB.getTime();
              })
              //replace the last status icon to active
              if(this.campaignHistory.length > 0){
                this.campaignHistory[this.campaignHistory.length - 1]['icon'] = this.activeStausImg;
                this.vinUpdateStatusMap[data?.deviceUpdateId] = this.campaignHistory[this.campaignHistory.length - 1]['statusMessage']
                this.vinUpdateStatusMap[data?.vehicleUpdateId] = this.campaignHistory[this.campaignHistory.length - 1]['statusMessage']
                if(updateTable === true){

                }
              }
                this.loadingStatusHistory = false;
              },
              error: (err) =>{
                console.error(err);
              this.loadingStatusHistory = false;
              }
            })
          },
          error: (err)=>{
            console.error(err);
            this.loadingStatusHistory = false;
          },
        })
      }


      getHeight(historyCategory){
        return (43 * (historyCategory.length-1))  + 'px';
      }


      getSummaryCounts(){

     if(this.activeTab===campaignManagementTabs.TCU_TAB){




    forkJoin({
      response1: this.deviceSoftwareUpdateControllerService.getVersionSummaryUsingGET(),
      response2: this.deviceSoftwareUpdateControllerService.getVersionSummaryUsingGET2(this.selectedCustomer?.customerId,this.userType)
    }).subscribe({
      next: ({ response1, response2 }) => {
        // Combine both responses
        this.softwareTcuCounts = {
          ...response1,
          ...response2
        };
      },
      error: (err) => {
        this.softwareTcuCounts = {};
      }
    });
  }else{
    this.vehicleResourceService.getSCMCAndBMSSummaryUsingGET(this.selectedCustomer?.customerId, this.userType)?.subscribe({next:response=>{
      this.softwareTcuCounts = response;
      this.totalTcuCampaign=response.totalVehicleCount
    },
    error:err=>{
      this.softwareTcuCounts = {};
      this.totalTcuCampaign=0
    }

  })

  }
    }


    getVehicleApprovalCount(){

      if(this.activeTab===campaignManagementTabs.SCM_TAB){

        this.customerApprovalControllerService.getVehicleApprovalCountUsingGET(this.selectedCustomer.customerId, this.userType)?.subscribe({next:response=>{

          this.autoApprovalEnabledCount=response.autoApprovalEnabledCount
          this.autoApprovalDisabledCount=response.autoApprovalDisabledCount

       },
       error:err=>{

        this.autoApprovalEnabledCount=0
        this.autoApprovalDisabledCount=0
       }

    })

  }

}

    getOtaSofwareList() {
      this.getSummaryCounts()
      this.getVehicleApprovalCount()
      this.getAllOtaSofware();

    }

    afterSelectingPageSize(event) {
      this.PER_PAGE = event.value;
      this.CURR_PAGE=1
      this.OtaTcuDataSource=[]
      this.getAllOtaSofware();
      this.elPagination.resetPage();

    }

    afterPageSelected(page: any) {
      this.CURR_PAGE = page;
      this.OtaTcuDataSource=[]
      this.getAllOtaSofware()
    }

    updateSearchModel($event: string, type) {
      const text = $event.toLowerCase();
      if (text) {
        if (type === 'campaign') {
          this.filteredCampaignDataSource = this.tcuCampaignDetails.filter((x: any) => {
            // Check if the first element in the "OTA-TCU" array (macId) matches the search text
            return x["OTA-TCU"] && x["OTA-TCU"][0] && x["OTA-TCU"][0].toLowerCase().includes(text);
          });
        }
      } else {
        this.filteredCampaignDataSource = undefined
      }
    }


    onSelectionChanged(isSelected: boolean) {
      this.isSelected = isSelected;
    }

    afterSelectingDropdown(event) {
      // if (event) {
      //   this.displayedCols = [...event.split(',')];
      // } else {
      //   this.displayedCols = [...this.tcuCols];
      // }
      // this.campaignOptions.forEach(item => {
      //   if(this.displayedCols.includes(item.key)) {
      //     item.selected = true;
      //   } else {
      //     item.selected = false;
      //   }
      // })

      if(event){
        this.currentStatus={
          status:event
        }
        this.selectedLabel=event
        this.CURR_PAGE=1
        this.OtaTcuDataSource=[]
        this.elPagination?.resetPage()
        this.getAllOtaSofware()

      }else{
        this.currentStatus={}
        this.selectedLabel=event
        this.CURR_PAGE=1
        this.OtaTcuDataSource=[]
        this.elPagination?.resetPage()
        this.getAllOtaSofware()

      }
    }

    setSortedData(event){
      // this.softwateTcuDataSource.data = [...event]
    }


    public openConfirmationDialog(
      title: string,
      message: string,
      subHeading: string,
      callback: (reason) => void
    ) {
      const dialogRef = this.dialog.open(PopupPocComponent, {
        data: {
          title: title,
          description: message,
          progressTitle: "",
          showLoading: false,
          showCompleted: false,
          showConfirm: true,
          showInput: true,
          subHeading: subHeading,
          type:TOASTER_TYPES.APPROVAL

        },
        disableClose: true,
      });

      dialogRef
        .afterClosed()
        .subscribe((result) => {
          if (result) {
            callback(result);
          }
        });
    }


    onApprovebuttonclicked(){

      let isSelected:boolean

      isSelected = this.selection.selected.length > 0 


      if(isSelected){
      this.openConfirmationDialog(
        `Authorization Required`,
        'confirmationMessage',
        `Reasons for / Remarks*`,
        (result) => {
          this.finalApprove()
        }
      );

    }else{

      const dialogRefError = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'Error',
          description: `Selected Registration No(s) should have approval type as "Disabled" and current status as "Waiting for approval" to proceed for OTA Approval`,
          progressTitle: '',
          showLoading: false,
          type:TOASTER_TYPES.ERROR
        },
      });

    }

    }

    finalApprove(){

      const dialogRefProcessing = this.dialog.open(PopupPocComponent, {
        data: {
          fileName: `Please wait processing… `,
          description: "Processing…",
          progressTitle: "",
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });

      this.newArray = [];

      if(!this.isSelectedAll){event
      this.selection.selected.forEach((items) => {
        this.newArray.push(items.data.vehicleId);
        });
      }


      this.deviceUpdateResourceService.customerSCMAndBMSApproveUsingPOST(this.newArray,this.isSelectedAll,this.userType)?.subscribe({next:response=>{

      dialogRefProcessing?.close();
      this.isUnCheck=true
       const dialogRefSuccess = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'Success',
          description: 'Approved successfully!',
          progressTitle: '',
          showLoading: false,
          type:TOASTER_TYPES.SUCCESS
         },
       });
        if (this.isSelectedAll) {
          this.isSelectedAll = false
        }
        this.getCurrentStatusList()
        this.getOtaSofwareList();
        this.selection.clear()
        setTimeout(() => {
          dialogRefSuccess.close();
          this.isUnCheck = false
        }, 3000);
      },
      error:err=>{
        console.error(err);
        dialogRefProcessing.close();
        const dialogRefError = this.dialog.open(PopupPocComponent, {
          data: {
            title: 'Error',
            description: 'Error occurred while approving package versions.',
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError.close();
        }, 2000);
      }

    })
    }


    onCheckClicked(event){

      this.softwateTcuDataSource.data = this.softwateTcuDataSource.data.map(softwareGroup => {
        return softwareGroup.map(softwareItem => {
            if (softwareItem['OTA-TCU'][1] === event['OTA-TCU'][1]) {
                return {
                    ...softwareItem,
                    isSelected: event.isSelected
                };
            }
            return softwareItem;
        });
    });

    this.checkSelectedAll()
    this.checkAutoApproveStatus()

    this.softwateTcuDataSource.data=[...this.softwateTcuDataSource.data]
    console.log("softwateTcuDataSource",this.softwateTcuDataSource.data)
    }



    onToggleClicked(event){

      const enableDes=`You are about to ${event.isApproved ? 'Disable' : 'Enable'} Auto Approval for this vehicle for "${event['OTA-TCU'][0]}".This will automatically approve OTA updates without manual intervention..`
       const disableeDes=`You are about to ${event.isApproved ? 'Disable' : 'Enable'} Auto Approval for this vehicle for "${event['OTA-TCU'][0]}".This means updates will require manual approval before installation..`
      const successPopup = this.dialog.open(PopupPocComponent, {
        data: {
          title: `${event.isApproved ? 'Disable' : 'Enable'} approval for "${event['OTA-TCU'][0]}"`,
          description: event.isApproved ? disableeDes:enableDes,
          progressTitle: "",
          showLoading: false,
          showCompleted: false,
          approval:true,
          showConfirm: true,
          type:TOASTER_TYPES.AUTO_APPROVAL
        },
        disableClose: true,
      });
      successPopup.afterClosed().subscribe((d) => {
        if (d?.data === "success") {
          this.setVehicleAutoApprove()
        }else{
          this.revertToggleSwitch(event)
        }
      });
    }


    revertToggleSwitch(event){
      this.softwateTcuDataSource.data = this.softwateTcuDataSource.data.map(softwareGroup => {
        return softwareGroup.map(softwareItem => {
            if (softwareItem['OTA-TCU'][1] === event['OTA-TCU'][1]) {
                return {
                    ...softwareItem,
                    isApproved: event.isApproved
                };
            }
            return softwareItem;
        });
    });

       this.softwateTcuDataSource.data=[...this.softwateTcuDataSource.data]


    }


    setVehicleAutoApprove(){

      let selectedVehicleIds: number[] = [];


      if (!this.isSelectedAll) {
        this.selection.selected.forEach((items) => {

          selectedVehicleIds.push(items.data.vehicleId);
        });
      }

       this.softwateTcuDataSource.data=[...this.softwateTcuDataSource.data]
      const dialogRefProcessing = this.dialog.open(PopupPocComponent, {
        data: {
          fileName: `Please wait processing… `,
          description: "Processing…",
          progressTitle: "",
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });

      const check = this.autoApproveChecked === 'Enable' ? true : false;


      this.customerApprovalControllerService.autoApproveByVehicleIdUsingPATCH(check,selectedVehicleIds,this.isSelectedAll,this.selectedCustomer?.customerId,this.userType)?.subscribe({next:response=>{
        this.isUnCheck=true
        if (this.isSelectedAll) {
          this.isSelectedAll = false
        }
        this.getCurrentStatusList()
        this.getOtaSofwareList();
        this.selection.clear()
        dialogRefProcessing?.close();
       const dialogRefSuccess = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'Success',
          description: `${check ? 'Enabled' : 'Disabled'} successfully!`,
          progressTitle: '',
          showLoading: false,
          type:TOASTER_TYPES.SUCCESS
        },
      });

      setTimeout(() => {
        dialogRefSuccess.close();
        this.isUnCheck=false
      }, 3000);
         },
        error:err=>{

          this.softwateTcuDataSource.data = this.softwateTcuDataSource.data.map(softwareGroup => {
            return softwareGroup.map(softwareItem => {
                if (softwareItem['OTA-TCU'][1] === event['OTA-TCU'][1]) {
                    return {
                        ...softwareItem,
                        isApproved: this.autoApproveChecked
                    };
                }
                return softwareItem;
            });
        });


        dialogRefProcessing.close();
        const dialogRefError = this.dialog.open(PopupPocComponent, {
          data: {
            title: 'Error',
            description: 'Error occurred while enable the auto approval.',
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError.close();
        }, 2000);



      }

    })


    }


  checkToggleStatus(){


    this.customerApprovalControllerService.checkAutoApprovalStatusUsingGET(this.selectedCustomer.customerId)?.subscribe({next:response=>{

       this.toggleStatus=response.status.toLowerCase();
      if(response.status==='ENABLED'){
      // this.autoApproveChecked=true
      }else{
        // this.autoApproveChecked=false
      }


    },
    error:err=>{


    }

    })


  }


  onSingleCheckboxClicked(event){

    const foundVehicle = this.selection.selected.find(items => items.vin[1] === event.vin[1]);

    if (foundVehicle) {
      this.selection.deselect(foundVehicle);
    }else{
    this.selection.select(event);
   }
    this.checkAutoApproveStatus()
    this.checkIsAllSelected()

  }

  checkIsAllSelected(){
    if(this.selection.selected.length===0){
      this.isSelectedAll=false
    } else if(this.totalRecords===this.selection.selected.length ){
      this.isSelectedAll=true
    }else if(this.totalRecords >this.selection.selected.length){
      this.isSelectedAll=false
    }
    }


    onSelectAllCheckboxClicked(event){

      this.isSelectedAll=event

      if(this.isSelectedAll){
        this.OtaTcuDataSource.forEach((row) => this.selection.select(row));
        }else{
        this.selection.clear()
        }
      this.checkAutoApproveStatus()

    }

    checkSelectedAll(){

      if(this.isSelectedAll){
        this.OtaTcuDataSource.forEach((row) => this.selection.select(row));
        }else{
        this.selection.clear()
        }
    }


    restrictCheckBoxDiable(){
      if(this.autoApproveChecked){
        // this.autoApproveChecked = true
        this.intercom.showToaster(
          'ERROR',
          'Once auto approve enabled we cannot disable again,!',
          TOASTER_TYPES.ERROR
        );
          }

    }

    onMouseEnter() {
      console.log("Mouse entered the info icon!");
    }

    onMouseLeave() {
      console.log("Mouse left the info icon!");
    }

    onApprovalTypeChange(event) {

     if(this.selection.selected.length>0){
      this.autoApproveChecked= event
        const successPopup = this.dialog.open(PopupPocComponent, {
          data: {
            title: this.autoApproveChecked,
            description: "Do you want to proceed with Auto Approval enable,Once it's enabled we can't revert back again ?",
            progressTitle: "",
            showLoading: false,
            approval:false,
            showCompleted: false,
            showConfirm: true,
            type:TOASTER_TYPES.AUTO_APPROVAL
          },
          disableClose: true,
        });
        successPopup.afterClosed().subscribe((d) => {
          if (d?.data === "success") {


            const isToggledFlag = event === 'Enable' ? true : false
            this.setVehicleAutoApprove()

          }else{
            // this.autoApproveChecked=!this.autoApproveChecked
          }
        });

      }else{



          const dialogRefError = this.dialog.open(PopupPocComponent, {
            data: {
              title: 'Error',
              description: "'No Registration No is selected,please select atleast one Registration No.'",
              progressTitle: '',
              showLoading: false,
              type:TOASTER_TYPES.ERROR
            },
          });



      }



  }

    setAutoApprove(event){

      const dialogRefProcessing = this.dialog.open(PopupPocComponent, {
        data: {
          fileName: `Please wait processing… `,
          description: "Processing…",
          progressTitle: "",
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });

      this.customerApprovalControllerService.autoApproveCustomerUsingPATCH( this.selectedCustomer.customerId,event)?.subscribe({next:response=>{
        this.isSelectedAll=false
        this.getCurrentStatusList()
        this.getOtaSofwareList();
        this.selection.clear()
        dialogRefProcessing?.close();
       const dialogRefSuccess = this.dialog.open(PopupPocComponent, {
        data: {
          title: 'Success',
          description: 'Package approved successfully!',
          progressTitle: '',
          showLoading: false,
          type:TOASTER_TYPES.SUCCESS
        },
      });

      setTimeout(() => {
        dialogRefSuccess.close();
      }, 3000);
         },
        error:err=>{
        // this.autoApproveChecked=!this.autoApproveChecked
        dialogRefProcessing.close();
        const dialogRefError = this.dialog.open(PopupPocComponent, {
          data: {
            title: 'Error',
            description: 'Error occurred while enable the auto approval.',
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError.close();
        }, 2000);



      }

    })
    }

    onApprovalTypeFilterChange(event){

      const all= 'All'

      if(event===all){
       this.approvalStatus= {

       }
       this.OtaTcuDataSource=[]
       this.getAllOtaSofware()
       this.CURR_PAGE=1

      }else{

        this.approvalStatus= {
          flag:event==='Enabled'? true:false
         }
         this.OtaTcuDataSource=[]
         this.getAllOtaSofware()
         this.CURR_PAGE=1

      }

  }


  onSortTriggerClicked(event:any){
    this.OtaTcuDataSource=[]
    this.sortCondition = this.transformSortingObject(event)
    this.getAllOtaSofware();
  }

  onSearchTriggerClicked(event:any){
    this.OtaTcuDataSource=[]
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;
    this.getAllOtaSofware();
    this.elPagination?.resetPage();
  }

  transformSortingObject(source) {

    if (source.active === "vin") {
      return [{ direction: source.direction, field: this.selectedSearchCriteria }];
    }

    else {
      if ((source.active === "currentVersion" || source.active === "nextVersion") && this.activeTab === campaignManagementTabs.SCM_TAB) {
        return [{ direction: source.direction, field: "vehicleType" }];
      }
      else {

        if (source?.direction !== null && source?.direction !== undefined && source?.direction !== "") {
          return [{
            direction: source.direction,  // Keep direction value as is
            field: source.active          // Assign active value to field
          }];
        } else {
          return [{ direction: "desc", field: "statusOn" }];
        }
      }
    }

  }

  transformSearchPayload(source) {
    let transformed = {};
    let skipSearch = ["campaignType", "contentType", "otaCampaignType", "priority"]
    Object.keys(source).forEach(key => {
      if (skipSearch.indexOf(key) === -1) {

        if (key === 'vin' && (source[key] !== null && source[key] !== undefined && source[key] !== "")) {

          transformed[this.selectedSearchCriteria] = { field: this.selectedSearchCriteria, value: source[key] };
        }

        else {
          if ((key === 'currentVersion' || key === 'nextVersion') && this.activeTab === campaignManagementTabs.SCM_TAB && (source[key] !== null && source[key] !== undefined && source[key] !== "")) {
            transformed['vehicleType'] = { field: 'vehicleType', value: source[key] };
          }
          else {
            if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
              transformed[key] = { field: key, value: source[key] };
            }
          }

        }
      }
    });
    return transformed;
  }


  expandRowClicked(event) {
    this.deviceSoftwareUpdateControllerService.getDeviceCampaignDetailsUsingGET(event.data.vehicleId)?.subscribe({
      next: (x: any) => {
        this.childTableData = x.map(x => {
          return {
            data: { id: x?.campaignId,pkgVersionId:x?.versionId},
            'noFilter': '',
            'noSearch':'',
            'deviceType': x.deviceType,
            'currentVersion': x?.currentVersion? x.currentVersion:'-',
            'nextVersion': x?.nextVersion? x.nextVersion:'-',
            'campaignName': x?.campaignName? x.campaignName :'-',
            'approval': '',
            'releaseNotes': x?.campaignName? x.campaignName :'-',
            'progress': x.currentStatus,
          }
        });
      },
      error: err => {
        this.childTableData = []
      }
    });
  }


  selectedSearchCriteriaClicked(event){

    this.selectedSearchCriteria=event
  }

  getColumnsForUserTypeByHeader(userType) {
    const allowedHeaders = this.headerFieldsByUserType[userType] || [];
    let filteredColumns = []
    if(this.activeTab === campaignManagementTabs.SCM_TAB){
      filteredColumns = this.customScmColumns.filter(col => allowedHeaders.includes(col.field));  
    }
      // Filter columns where header matches allowed headers
    if(this.activeTab === campaignManagementTabs.TCU_TAB){
    filteredColumns = this.customColumns.filter(col => allowedHeaders.includes(col.field));
    }
    return [...filteredColumns];
     
  }


  }
