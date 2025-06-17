import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ConfigCampaignResourceService } from 'api-lib-poc';
import { IntercomService, UserAuthority, PopupComponent, TimezoneService, TOASTER_TYPES, UserPermissionService } from 'common-lib';
import { PaginationComponent } from 'common-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserAuthorityPaccarPoc } from 'projects/common-lib/src/lib/kpit-component/enums/user-authority-paccar-poc';

@Component({
  selector: 'lib-campaign-list-screen',
  templateUrl: './campaign-list-screen.component.html',
  styleUrls: ['./campaign-list-screen.component.scss']
})
export class CampaignListScreenComponent implements OnInit {
  @ViewChild('dgnPagination') elPagination: any
  hardcodedCampaignData: {
    'Name': string; 'Campaign ID': number, 'Description': string; 
    'Vehicle Type': string; 'Vehicle Count': number; 'Configuration Type':string, 'Status': string; 
    'Received Date': string; 'Effective Date': string; 'Action Taken By': string;
    'Act': string;
  }[];
  campaignCounts: any= {};
  campaignTotalCount: number = 0;
  selectedCampaignType = 'MANUAL';

  sortCondition : any =  [];
  searchCondition : any = {};

   customColumns: any = [
      { field: "noFilter" ,visible: true, width: '0px'},
      { field: "select",visible: true, width: '80px'},
      { field: "id", header: "Campaign ID", sortable: true, searchable: true ,visible: true,width:'120px'},
      { field: "title", header: "Name", sortable: true, searchable: true ,visible: true, customTemplate: 'navi-link',width:'200px'},
      { field: "description", header: "Description", sortable: true, searchable: true ,visible: true,width:'180px'},
      { field: "vehicleType", header: "Vehicle Type", sortable: true, searchable: true ,visible: true,width:'130px'},
      { field: "vehicleCount", header: "Vehicle Count", sortable: false, searchable: false ,visible: true,width:'130px'},
      { field: "configCampaignType", header: "Campaign Type", sortable: false, searchable: true ,visible: true,width:'180px'},
      { field: "status", header: "Status",customTemplate: 'campaign-status' , sortable: true, searchable: true ,visible: true},
      { field: "updatedBy", header: "Action Taken By", sortable: true, searchable: true,visible: true},
      { field: "createdBy", header: "Created By", sortable: true, searchable: true,visible: true},
      { field: "action", header: "Actions",customTemplate: 'campaign-action', sortable: false, searchable: false,visible: true},
      { field: "configCampaignCategory", header: "Campaign Category", sortable: true, searchable: true,visible: false},
      { field: "createdOn", header: "Created At", sortable: true, searchable: false,visible: false},
      { field: "startOn", header: "Started At", sortable: true, searchable: false,visible: false},
      { field: "updatedOn", header: "Action Taken At", sortable: true, searchable: true,visible: false},
      { field: "remark", header: "Remark", sortable: true, searchable: true,visible: false,},
    ];

 
  constructor(private router: Router, 
    public configCampaignResourceService: ConfigCampaignResourceService,
    private timezoneService: TimezoneService,
    private intercom: IntercomService, public dialog: MatDialog,
    private spinnerService: NgxSpinnerService,
  private userPermissionService:UserPermissionService) { }

  breadcrumb = 'Configuration Campaign Management > Campaigns'
  createPermission: string = UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN;
  fetchingData: boolean = true;
  selectedCustomer: any;
  PAGES = 1;
  PER_PAGE = 10;
  totalPackage =0;
  CURR_PAGE = 1;
  selectedPageSize: number;
  packageSearchModel: string;
  campaignSearchModel: string;
  dataSource = [];
  dataSource1 = [];
  content;
  searchQuery: string = '';
  campaignOptions = [
    {
      key: "Name",
      value: 'Name',
      selected: true
    },
    {
      key: "Campaign ID",
      value: 'Campaign ID',
      selected: true
    },
    {
      key: "Description",
      value: 'Description',
      selected: true
    },
    {
      key: "Vehicle Type",
      value: 'Vehicle Type',
      selected: true
    },
    {
      key: "Vehicle Count",
      value: 'Vehicle Count',
      selected: true
    },
    {
      key: "Campaign Type",
      value: 'Campaign Type',
      selected: true
    },
    {
      key: "Status",
      value: 'Status',
      selected: true
    },
    {
      key: "Action Taken By",
      value: 'Action Taken By',
      selected: true
    },
    {
      key: "Created By",
      value: 'Created By',
      selected: true
    },
    {
      key: "Campaign Category",
      value: 'Campaign Category',
      selected: false
    },
    {
      key: "Created At",
      value: 'Created At',
      selected: false
    },
    {
      key: "Started At",
      value: 'Started At',
      selected: false
    },
    {
      key: "Action Taken At",
      value: 'Action Taken At',
      selected: false
    },
    {
      key: "Remark",
      value: 'Remark',
      selected: false
    },
    {
      key: "Actions",
      value: 'Actions',
      selected: true
    },
  ];
  defaultCols = [ 'Campaign ID', 'Name', 'Description', 'Vehicle Type', 'Vehicle Count', 
  'Campaign Type', 'Status', 'Action Taken By', 'Created By', 'Actions'];
  displayedCols = this.defaultCols;
  approveDLCampaignAuthority: string = UserAuthorityPaccarPoc.DL_CAMAPIGNS.APPROVE_DATA_LOGGING_CAMPAIGN;

  ngOnInit(): void {
     if(!this.userPermissionService.checkAuthority(this.approveDLCampaignAuthority)){
          this.customColumns.forEach((item) => {
            if(item.field?.toLowerCase() == 'action'){
              item.visible = false;
            }
          })
        }
    this.spinnerService.show();
    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.getAllCampaigns();
    this.breadcrumb = 'Configuration Campaign Management > Campaigns'
    this.intercom.setSelectedModule('campaign-mgmt')
  }

  public onNewCampaignClicked() {
    this.intercom.setPersist('filtersModel',[])
    this.router.navigateByUrl('/screens/campaign-management/new-campaign');
  }

  public campaignRowClicked(event) {
    this.intercom.setPersist('selectedConfigCampaign',event);
    this.router.navigateByUrl(`/screens/campaign-management/details/${event.data.configCampaignDataId}`);
  }

  onApproveClick(selectedCampaign: any) {
    if(selectedCampaign) {
      const dialogRefProcessing = this.dialog.open(PopupComponent, {
        data: {
          title: 'Please wait while campaign is approving',
          description: 'Processing…',
          progressTitle: '',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });
      const reqJSON = {
        id: selectedCampaign?.element?.data?.configCampaignDataId,
        configCampaignStatus: 'approved',
        remark: selectedCampaign.reason
      }
      this.configCampaignResourceService.updateConfigCampaignDataStatusUsingPATCH(
        reqJSON
      ).subscribe((data: any) => this.onApproveRejectSuccess?.(dialogRefProcessing, 'approved'),
        (error) => this.onApproveRejectError?.(dialogRefProcessing, 'approving')
      )
    }
  }
  
  onRejectClick(selectedCampaign: any) {
    if(selectedCampaign) {
      const dialogRefProcessing = this.dialog.open(PopupComponent, {
        data: {
          title: 'Please wait while campaign is rejecting',
          description: 'Processing…',
          progressTitle: '',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });
      const reqJSON = {
        id: selectedCampaign?.element?.data?.configCampaignDataId,
        configCampaignStatus: 'rejected',
        remark: selectedCampaign.reason
      }
      this.configCampaignResourceService.updateConfigCampaignDataStatusUsingPATCH(
        reqJSON
      ).subscribe((data: any) => this.onApproveRejectSuccess(dialogRefProcessing, 'rejected'),
        (error) => this.onApproveRejectError(dialogRefProcessing, 'rejecting')
      )
    }
  }

  onApproveRejectSuccess(dialogRefProcessing, action) {
    dialogRefProcessing?.close();
    const dialogRefSuccess = this.dialog.open(PopupComponent, {
      data: {
        title: 'Success',
        description: `Campaign ${action} successfully!`,
        progressTitle: '',
        showLoading: false,
        type:TOASTER_TYPES.SUCCESS
      },
    });
    setTimeout(() => {
      dialogRefSuccess?.close();
    }, 3000);
    this.getAllCampaigns();
  }

  onApproveRejectError(dialogRefProcessing, action) {
    dialogRefProcessing.close();
    const dialogRefError = this.dialog.open(PopupComponent, {
      data: {
        title: 'Error',
        description: `Error occurred while ${action} campaigns.`,
        progressTitle: '',
        showLoading: false,
        type:TOASTER_TYPES.ERROR
      },
    });
    setTimeout(() => {
      dialogRefError.close();
    }, 3000);
  }

  public getAllCampaigns() {
    this.fetchingData = true;
    this.dataSource=[]
    const params = { filterCriteria: `{\"$and\":[{\"customer_id\":${this.selectedCustomer?.customerId}},{\"\content_type":\"CONFIG\"},{\"config_campaign_type\":\"${this.selectedCampaignType}\"}]}` };
    let payload = {
      "configCampaignType": this.selectedCampaignType, "contentType": "CONFIG", "customerId": this.selectedCustomer?.customerId,
      "filterMap": this.searchCondition, "page": { "page": this.CURR_PAGE - 1, "size": this.PER_PAGE }, "sortList": [...this.sortCondition]
    }
    this.configCampaignResourceService.getConfigCampaignDataUsingPOST2(payload)?.subscribe((x: any) => {
      this.fetchingData = false;
      // x.content.sort((a: any, b: any) => b.createdAt.localeCompare(a.createdAt));
      this.content = x?.content?.map(x => {
        return {
          data: x,
          'title': x.name,
          'id': x.configCampaignDataId,
          'description': (x.description === null || x.description === undefined) ? 'NA' : x.description,
          'vehicleType': x.vehicleType,
          'vehicleCount': x.vehicleCount,
          'configCampaignType': x.configCampaignType,
          'status': x.campaignDataStatus,
          'updatedBy': x.actionTakenBy ? x.actionTakenBy : "-",
          'createdBy': x.createdBy,
          'action': '',
          'configCampaignCategory': x.configCampaignCategory,
          'createdOn': this.timezoneService.formatDateToString(x.createdAt),
          'startOn': this.timezoneService.formatDateToString(x.startedAt),
          'updatedOn': this.timezoneService.formatDateToString(x.actionTakenAt),
          'remark': x.remark,
        }
      });

      this.dataSource1 = this.content; // Stored for sorting
      this.dataSource = this.content;
      this.PAGES = x.totalPages;
      this.totalPackage = x.totalElements;
      this.spinnerService.hide();
    }, error => {
      this.fetchingData = false;
      this.spinnerService.hide();
      const failPopup = this.dialog.open(PopupComponent, {
        data: {
          title: "Fetching data failed.",
          description: `It was not possible to fetch data at this moment please try again later.`,
          type: TOASTER_TYPES.ERROR,
        },
      });
    })
    this.getCampaignStatus();
  }

  public afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;
    this.CURR_PAGE = 1;
    this.elPagination?.resetPage();
    this.getAllCampaigns()
  }

  resetPagination() {
    this.dataSource = PaginationComponent.processPages(this.content,this.PAGES,this.selectedPageSize)
    this.CURR_PAGE = 1;
    this.PAGES = this.dataSource.length;
    if(this.elPagination) {
      this.elPagination.resetPage();
    }
  }  

  public afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getAllCampaigns()
  }

  applySearch() {
    if (this.searchQuery.trim() === '') {
      this.content = this.dataSource1;
    } else {
      const searchTerm = this.searchQuery.toLowerCase();
      this.content = this.dataSource1.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchTerm)
        )
      )
    }
    this.resetPagination();
  }

  public afterSelectingDropdown(event) {
    if (event) {
      this.displayedCols = [...event.split(',')];
    } else {
      this.displayedCols = [...this.defaultCols];
    }
    this.campaignOptions.forEach(item => {
      if(this.displayedCols.includes(item.value)) {
        item.selected = true;
      } else {
        item.selected = false;
      }
    })

    let fitlerColumn = []
    this.customColumns.forEach(item => {
      if(item.field === 'noFilter' || item.field === 'select' ){
        item.visible = true;
      }
      else{
        if(this.displayedCols.includes(item.header)) {
          item.visible = true
        }else{
          item.visible = false
        }
      }
      fitlerColumn.push(item)
    })
    this.customColumns = [...fitlerColumn]  
  }

  getCampaignStatus(){
    this.configCampaignResourceService.getCampaignCountStatusWiseUsingGET()?.subscribe({next:response=>{
      this.campaignTotalCount = 0;
      this.campaignCounts = response;
      for (const key in this.campaignCounts) {
        this.campaignTotalCount += this.campaignCounts[key];
      }
    },
    error:err=>{
      console.error(err);
    }
  })
  }

  onCampaignTypeChange(value) {
    this.selectedCampaignType = value;
    this.getAllCampaigns();
  }


  onSortTriggerClicked(event: any) {
    this.sortCondition = this.transformSortingObject(event)
    this.getAllCampaigns()
  }

  onSearchTriggerClicked(event: any) {
    this.searchCondition = this.transformSearchPayload(event)
    this.CURR_PAGE = 1;
    this.elPagination?.resetPage();
    this.getAllCampaigns()
  }

  transformSortingObject(source) {
    if (source?.direction !== null && source?.direction !== undefined && source?.direction !== "") {
      return [{
        direction: source.direction,
        field: source.active
      }];
    } else {
      return [];
    }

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
}
