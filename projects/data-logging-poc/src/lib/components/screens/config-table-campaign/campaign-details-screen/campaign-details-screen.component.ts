import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfigCampaignResourceService, ManifestVersionResourceService, CampaignDataResourceService, DeviceUpdateResourceService, ConfigVehicleUpdateResourceService } from 'api-lib-poc';
import { IntercomService, PaginationComponent, UserAuthority, TimezoneService} from 'common-lib';
import { UserAuthorityPaccarPoc } from 'projects/common-lib/src/lib/kpit-component/enums/user-authority-paccar-poc';

@Component({
  selector: 'lib-campaign-details-screen',
  templateUrl: './campaign-details-screen.component.html',
  styleUrls: [
    '../../common5.scss',
    '../../common-screen.scss',
    './campaign-details-screen.component.scss'
  ]
})
export class CampaignDetailsScreenComponent implements OnInit {

  constructor(
    private manifestVersionResourceService: ManifestVersionResourceService,
    private router: Router, private activatedRoute: ActivatedRoute, 
    private timezoneService: TimezoneService,
    private configCampaignResourceService: ConfigCampaignResourceService,
    private campaignResourceService: CampaignDataResourceService,
    private configVehicleUpdateResourceService: ConfigVehicleUpdateResourceService,
    private deviceUpdateResourceService: DeviceUpdateResourceService,
    private intercom: IntercomService
  ) { }

  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter();
  @ViewChild('snav') snav:any;
  @ViewChild('dgnRowPerPage') elPagination: any; 
  @ViewChild('dgnPagination') elPagePagination: any;
  
  campaignDetails = [];
  campaignVehicles = [];
  mainContentOptions = {
  tabs: ['Campaign Vehicles', 'Configuration Tables'],
  onCreateClicked: this.onNewCampaignClicked.bind(this),
  permissions:[UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN],
  };
  fetchingData: boolean = true;
  selectedCustomer: any;
  activeSlide: any;
  id: any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  campaignDataSource = new MatTableDataSource<any>();
  vehicleDataSource = [];
  configTableDataSource = new MatTableDataSource<any>();
  breadcrumb = "Configuration Campaign Management > Campaign > Campaign Vehicles";
  packageDetails: any;
  inprogressDevices: number = 0;
  failedDevices: number = 0;
  batchDetailId;
  parentCols = ['NAME', 'Description', 'Vehicle Type', 'Vehicle Count', 'Campaign Type', 'Status', 'Action Taken By', 'Created By'];
  childCols = ['Vin', 'Vehicle Type', 'Update Status', 'Timestamp']
  selectedConfigCampaign: any;
  totalRecords: any = 0;
  createdCheckImg = 'img/created_check.png';
  inprogressCheckImg = 'img/inprogress_check.png';
  finishedCheckImg = 'img/finished_check.png';
  campaignHistory:any = [
    {
      icon:this.createdCheckImg,
      statusMessage:'CREATED',
      date:'',
      status:'done'
    },
    {
      icon:this.inprogressCheckImg,
      statusMessage:'PENDING_FOR_APPROVAL',
      date:'',
      status:'active'
    }
  ];
  vehicleHistory:any = [
    {
      icon:this.inprogressCheckImg,
      statusMessage:'PENDING_FOR_APPROVAL',
      date:'',
      status:'active'
    }
  ];
  loadingStatusHistory: boolean = false;
  customColumns: any = [ 
    { field: "noFilter" ,visible: true, width: '0px'},
    { field: "select",visible: true, width: '80px'},
    { field: "vin", header: "Vin",  sortable: true, searchable: true ,visible: true},
    { field: "updatedStatus", header: "Update Status",customTemplate:"update-status", sortable: true, searchable: true ,visible: true,},
    { field: "statusOn", header: "Timestamp", sortable: true, searchable: false ,visible: true},
  ];
  sortCondition : any =  [];
  searchCondition : any = {};

  ngOnInit(): void {
    this.intercom.setSelectedModule("campaign-mgmt")
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    // this.getAllCampaigns();

    if (this.intercom.getPersist("selectedConfigCampaign")) {
      this.selectedConfigCampaign = this.intercom.getPersist("selectedConfigCampaign");
      this.getSecondChildData(this.id);
    }
    this.activeSlide = this.mainContentOptions.tabs[0];
  }

  onNewCampaignClicked() {

  }

  getAllCampaigns() {
    const params = { filterCriteria: `{\"$and\":[{\"customer_id\":${this.selectedCustomer.customerId}},{\"\content_type":\"CONFIG\"}]}` };
    this.configCampaignResourceService.getConfigCampaignDataUsingPOST(params as any, 0, 2000).subscribe((x: any) => {
      this.campaignDetails = x.content.filter((y: any) => {
        if (y.configCampaignDataId === parseInt(this.id)) {
          return x;
        }
      });
      this.campaignDataSource.data = this.campaignDetails.map(x => {
        return { 
          data: x,
          'NAME': x.name,
          'Description': (x.description === null || x.description === undefined) ? 'NA' : x.description,
          'Vehicle Type': x.vehicleType, 
          'Vehicle Count': x.vehicleCount,
          'Campaign Type': x.configCampaignType,
          'Status': x.campaignDataStatus,
          'Action Taken By': x.actionTakenBy,
          'Created By': x.createdBy,
        }
      });
      this.campaignDataSource.data = [...this.campaignDataSource.data];
      this.getSecondChildData(this.id);
    })
  }

  getSecondChildData(id) {
    this.configCampaignResourceService.getConfigBatchDetailsUsingGET(id).subscribe((batchDetails: any) => {
      if(batchDetails) {
        this.batchDetailId = batchDetails.configBatchDetailId;
        this.getCampaignVehicles(this.batchDetailId);
      
        }
      }
    );
  }



  getCampaignVehicles(id) {
    this.fetchingData = true;
    this.vehicleDataSource=[]
    let payload = {"filterMap":this.searchCondition,"sortList":[...this.sortCondition]}
    this.configCampaignResourceService.getVehicleDetailsByBatchUsingPost(payload,id, this.CURR_PAGE-1, this.PER_PAGE).subscribe((y: any) => {
      this.fetchingData = false;
      this.campaignVehicles = y.content;
      this.totalRecords = y.totalElements;
      if (this.campaignVehicles.length) {
        this.campaignVehicles = this.campaignVehicles.map((x: any) => {
          return { 
            data: x,
            'vin': x.vinNumber, 
            'updatedStatus': x.updatedStatus, 
            'statusOn': this.timezoneService.formatDateToString(x.statusOn)
          }
        });
        this.vehicleDataSource = this.campaignVehicles
        this.PAGES =y.totalPages;
      }else{
        this.PAGES =0;
      }
    }, (err: any) => {
      this.fetchingData = false;
      this.PAGES=0
      this.totalRecords =0;
    });
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getCampaignVehicles(this.batchDetailId);
  }

  onPrevClick() {
    this.router.navigateByUrl('/screens/campaign-management/list');
  }

  getConfigPackageVersionsByManifest(manifestVersionId: number) {
    this.manifestVersionResourceService.getAllContentVersionByManifestVersionIdUsingGET(manifestVersionId).subscribe((y: any) => {
      console.log("manifest version by id", y);
      let configData = y.content
      this.configTableDataSource.data.forEach(x => {
        x.children = configData.map((z: any) => {
          return { 'TABLE FILE NAME': z.fileName, 'VERSION NUMBER': z.version };
        });
      });
      this.configTableDataSource.data = [...this.configTableDataSource.data];
    })
  }

  getPackageDetailsByManifestId(id) {
    this.manifestVersionResourceService.getAllPackagesInManifestUsingGET(id).subscribe((x: any) => {
      console.log("package version details by manifest id", x);
      this.packageDetails = x[0];
    })
  }

  BatchRowClickedd(event: { element: any, index: number, campaignIds, batchDetailIds }) {
  }

  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;
    this.CURR_PAGE = 1;
    this.getCampaignVehicles(this.batchDetailId);
    this.elPagePagination.resetPage()
  }

  resetPagination() {
    this.vehicleDataSource = PaginationComponent.processPages(this.campaignVehicles, this.PAGES, this.PER_PAGE);
    this.CURR_PAGE = 1;
    this.PAGES = this.vehicleDataSource.length;
    if (this.elPagination) {
      this.elPagination.resetPage();
    }
  }

  getHeight(historyCategory){
    return (43 * (historyCategory.length-1))  + 'px'; 
  }

  statusClicked(data){
    console.log("data here 12-- ", data);
    if(this.selectedConfigCampaign.status.toLowerCase() == "rejected"){
      this.campaignHistory[1].icon = this.finishedCheckImg;
      this.campaignHistory[1].statusMessage = "REJECTED";
      this.vehicleHistory[0].icon = this.finishedCheckImg;
      this.vehicleHistory[0].statusMessage = "REJECTED";
    }
    if(data['updatedStatus'].toLowerCase() !== 'pending' 
      && data['updatedStatus'].toLowerCase() !== 'rejected'){
      this.loadingStatusHistory = true;
      this.getCampaignHistory();
      this.getVehicleHistory(data);
    }
    else{
      this.campaignHistory[0].date = this.selectedConfigCampaign["createdOn"];
    }
    this.snav.toggle();
  }

  getCampaignHistory() {
    this.campaignHistory = [];
    this.configCampaignResourceService.getStatusHistoryUsingGET(this.id).subscribe({
      next: (response: any) => {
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

  getVehicleHistory(vehicleData) {
    this.vehicleHistory = [];
    this.configVehicleUpdateResourceService.getStatusHistoryUsingGET(vehicleData.data.vehicleUpdateId).subscribe({
      next: (response: any) => {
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
        this.loadingStatusHistory = false;
      },
      error: (err) => {
        console.error(err);
        this.loadingStatusHistory = false;
      },
    })
  }


  onSortTriggerClicked(event:any){  
    this.sortCondition = this.transformSortingObject(event)
    this.getCampaignVehicles(this.batchDetailId);
  }
  
  onSearchTriggerClicked(event:any){  
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;  
    this.elPagePagination?.resetPage();
    this.getCampaignVehicles(this.batchDetailId);
  }

  transformSortingObject(source) {
  if(source?.direction !== null && source?.direction !== undefined && source?.direction !== ""){
    return [{
      direction: source.direction,
      field: source.active
  }];
  }else{
    return [];
  }
  
}

transformSearchPayload(source) {
  let transformed = {};
  let skipSearch = ["campaignType","contentType","otaCampaignType","priority"]
  Object.keys(source).forEach(key => {
    if(skipSearch.indexOf(key) === -1){
      if (source[key] !== null && source[key] !== undefined && source[key] !== "") {
        transformed[key] = { field: key, value: source[key] };  
      }
    }
  });
  return transformed;
}
}
