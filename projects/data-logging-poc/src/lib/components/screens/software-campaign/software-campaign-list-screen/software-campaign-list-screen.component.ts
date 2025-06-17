import { Component, OnInit, Pipe, PipeTransform, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { CampaignDataResourceService, GeocodingService, PackageCreationResourceService, PackageVersionResourceService } from 'api-lib-poc';
import { ApprCampReqDTO } from 'api-lib-poc/model/apprCampReqDTO';
import { CampaignApprovalReqDTO } from 'api-lib-poc/model/campaignApprovalReqDTO';
import { ControlStyle } from 'azure-maps-control';
import { IntercomService, MenuService, PopupComponent, UserAuthority, TimezoneService, TOASTER_TYPES, SearchHeaderComponent, UserPermissionService } from 'common-lib';
import { PaginationComponent } from 'common-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserAuthorityPaccarPoc } from 'projects/common-lib/src/lib/kpit-component/enums/user-authority-paccar-poc';
// import { error } from 'console';
// import { assetU=rl } from 'projects/campaign-management-lib/src/lib/pipes/asset-url';
import { forkJoin } from 'rxjs';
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
  selector: 'lib-soft-campaign-list-screen',
  templateUrl: './software-campaign-list-screen.component.html',
  styleUrls: ['./software-campaign-list-screen.component.scss']
})

export class SoftwareCampaignListScreenComponent implements OnInit {
  @ViewChild('campPgnCmp') elPagination: any
  showTable:  boolean = false;
  sortCondition : any =  [{direction: "desc", field: "createdOn"}];
  searchCondition : any = {};
  customColumns: any = [
    { field: "filter" ,visible: true, width: '80px'},
    { field: "id", header: "Campaign ID", sortable: true, searchable: true ,visible: true,  width:'120px'},
    { field: "title", header: "Name", sortable: true, searchable: true ,visible: true, customTemplate: 'navi-link'},
    { field: "description", header: "Description", sortable: true, searchable: true ,visible: true},
    { field: "vehicleType", header: "Target Vehicle", sortable: true, searchable: true ,visible: true, width:'220px'},
    { field: "targetType", header: "Device Type", sortable: true, searchable: true ,visible: true, width:'120px'},
    { field: "deviceCount", header: "Device Count", sortable: true, searchable: true ,visible: true, width:'120px'},
    { field: "status", header: "Campaign Status", sortable: true, searchable: true, customTemplate: 'campaign-status' ,visible: true},
    { field: "createdBy", header: "Created By", sortable: true, searchable: true ,visible: true},
    { field: "createdOn", header: "Date", sortable: true, searchable: false,visible: true},
    { field: "campaignType", header: "Campaign Type", sortable: true, searchable: false,visible: false},
    { field: "contentType", header: "Content Type", sortable: true, searchable: false,visible: false},
    { field: "batchCount", header: "Batch Count", sortable: true, searchable: false,visible: false},
    { field: "batchExecutionThreshold", header: "Batch Executation Threshold", sortable: true, searchable: false,visible: false},
    { field: "otaCampaignType", header: "OTA Campaign Type", sortable: true, searchable: false,visible: false},
    { field: "priority", header: "Priority", sortable: true, searchable: false,visible: false},
    { field: "releaseNotes", header: "Release Notes", sortable: false, searchable: false, customTemplate: 'release-notes',visible: true, width:'120px'},
    { field: "Actions", header: "Actions", sortable: false, searchable: false , customTemplate: 'campaign-action',visible: true, width:'150px'}
  ];

  elementData = [
  ];

   columnDefs = [
    {
            headerName: 'Action',
            headerComponent: SearchHeaderComponent, // Custom header component
            suppressMenu: true, // Disable the column menu
            width: 50,
    },
    {
      field: 'Device Count',
     filter: 'agTextColumnFilter'
    },
      { 
        field: "Campaign ID",
        filter: 'agTextColumnFilter',
      },
      { 
        field: "Name",
        filter: 'agTextColumnFilter',
      },
      {
        field: "Description",
       filter: 'agTextColumnFilter'
      },
     
      {
        field: 'Campaign Status',
       filter: 'agTextColumnFilter'
      },
      {
        field: 'Created By',
       filter: 'agTextColumnFilter'
      },
      {
        field: 'Date',
       filter: 'agTextColumnFilter'
      }
    ];
  
    rowData = [];

    public context: { componentParent: SoftwareCampaignListScreenComponent } = {
      componentParent: this
    };


  clickedRow: any;
  campaignCounts: any= {};
  selectedPackageVersionId: number;
  campaignDataSourcePage: any;
  constructor(private router: Router,
    private timezoneService: TimezoneService,
    public campaignResourceService: CampaignDataResourceService,
    private intercom: IntercomService, public dialog: MatDialog,
    private geocoding:GeocodingService,
    private spinnerService: NgxSpinnerService,
    private packageCreationResourceService : PackageCreationResourceService,
    private userPermissionService: UserPermissionService,
    ) { }
  packageDataSource = new MatTableDataSource<any>();
  campaignDataSource = new MatTableDataSource<any>();
  clickedCampaignId: any;
  filteredCampaignDataSource: any;
  campaignDetails = [];
  loadingData: boolean = true;
  totalCampaign = 0;
  selectedItems: any[] = [];
  isSelected: boolean = false;
  campaignId: any;
  isFetchingData: boolean = true;
  breadcrumb = "Software Campaign  Management > Campaign Management"

  mainContentOptions = {
    createBtn: 'New Campaign',
    tabs: ['Campaigns'],
    onCreateClicked: this.onNewCampaignClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    createPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN
  };
  selectedCustomer: any;
  activeSlide: any;
  PAGES = 1;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  campaignSearchModel: string = '';
 

  campaignOptions = [
    {
      key: "Name",
      value: 'Name',
      selected: true
    },
   
    {
      key: "Description",
      value: 'Description',
      selected: true
    },
    {
      key: "Campaign ID",
      value: 'Campaign ID',
      selected: true
    },
    {
      key: "Target Vehicle",
      value: 'Target Vehicle',
      selected: true
    },
    {
      key: "Device Type",
      value: 'Device Type',
      selected: true
    },
    {
      key: "Device Count",
      value: 'Device Count',
      selected: true
    },
    {
      key: "Campaign Status",
      value: 'Campaign Status',
      selected: true
    },
    {
      key:'Date',
      value:'Date',
      selected:true
    },
    {
      key: "Created By",
      value: 'Created By',
      selected: true
    },
    {
      key:'Release Notes',
      value:'Release Notes',
      selected:true
    },
    {
      key: "Actions",
      value: 'Actions',
      selected: true
    },
    {
      key:'Campaign Type',
      value:'Campaign Type',
      selected:false
    },
    {
      key:'Content Type',
      value:'Content Type',
      selected:false
    },
    {
      key:'Batch Count',
      value:'Batch Count',
      selected:false
    },
    {
      key:'Batch Executation Threshold',
      value:'Batch Executation Threshold',
      selected:false
    },
    {
      key:'OTA Campaign Type',
      value:'OTA Campaign Type',
      selected:false
    },
    {
      key:'Priority',
      value:'Priority',
      selected:false
    }
  ];

  defaultCols = ['Campaign ID','Name', 'Description', 'Target Vehicle/<br/>Device Type', 'Device Count', 
  'Campaign Status', 'Created By', 'Date' ,'Release Notes','Actions'];
  displayedCols = this.defaultCols;
  createPermission: string = UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN;
  approveOTACampaignAuthority: string = UserAuthorityPaccarPoc.CAMPAIGNS.APPROVE_CAMPAIGN;

  ngOnInit(): void {
    if(!this.userPermissionService.checkAuthority(this.approveOTACampaignAuthority)){
          this.customColumns.forEach((item) => {
            if(item.field?.toLowerCase() == 'actions'){
              item.visible = false;
            }
          })
        }
    this.spinnerService.show()
    this.intercom.setSelectedModule("software-mgmt")

    this.selectedCustomer = this.intercom.getPersist('selectedCustomer');
    this.getAllCampaigns();
    this.activeSlide = this.mainContentOptions.tabs[0];
  }
  
  onNewCampaignClicked() {
    this.intercom.setPersist('selectedPak',{})
    this.router.navigateByUrl("/screens/campaign-management/software-new-campaign");
  }

  afterTabSelected(label) {
    this.activeSlide = label;
    if (this.activeSlide === "Campaign") {
      //this.getCampaignData();
      this.getAllCampaigns();
    }
    this.campaignDataSource.data = [...this.campaignDataSource.data];
  }

  campaignRowClicked(event) {
    if(event?.element){
      this.clickedRow = event.element;
    this.campaignDataSource.data = [...this.campaignDataSource.data]
    this.intercom.setPersist('selectedCampaign',event.element);
    this.router.navigateByUrl(`/screens/campaign-management/software-details/${event.element.data.id}`);
    }else{
    this.clickedRow = event;
    this.campaignDataSource.data = [...this.campaignDataSource.data]
    this.intercom.setPersist('selectedCampaign',event);
    this.router.navigateByUrl(`/screens/campaign-management/software-details/${event.data.id}`);
    }
    
  }

  campaignForNonAdmin(filter_criteria){
    this.isFetchingData = true;
    this.showTable = false
    this.campaignResourceService.getAllCampaignDataByFilterCriteriaUsingPOST(
      {
        filterCriteria: filter_criteria
      } as any, 0, 2000)?.subscribe({
        next:(x: any) => {
          this.isFetchingData = false;
          if(!x.content.length){
            return;
          }

          x.content.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
          this.clickedCampaignId = x.content[0].campaignId;
          this.campaignDataSource.data = x.content.map(x => {
            return {
              data: { id: x.campaignId, 'packageTitle':x.pkgTitle, vehicleType:x?.vehicleType, deviceType:x?.targetType  },
              "Name": x.title,
              "Campaign ID": x.campaignId,
              "Description": (x.description === null || x.description === undefined) ? 'NA' : x.description,
              "Target Vehicle/<br/>Device Type": x?.vehicleType + " - " + x?.targetType,
              "Device Count": x.deviceCount,
              "Campaign Status": x.status,
              "Created By": x.createdBy,
              "Date": this.timezoneService.formatDateToString(x.createdOn),
              "Actions":'',
              "Campaign Type": x.campaignType,
              "Content Type": x.contentType,
              "Batch Count": x.batchCount,
              "Batch Executation Threshold": x.batchExecutionThreshold,
              "OTA Campaign Type": x.otaCampaignType,
              "Priority": x.priority,
            }
          });
          this.campaignDataSourcePage = x.content.map(x => {
            return {
              data: { id: x.campaignId, 'packageTitle':x.pkgTitle, vehicleType:x?.vehicleType, deviceType:x?.targetType  },
              "title": x.title,
              "campaignId": x.campaignId,
              "description": (x.description === null || x.description === undefined) ? 'NA' : x.description,
              "vehicleType": x?.vehicleType + " - " + x?.targetType,
              "deviceCount": x.deviceCount,
              "status": x.status,
              "createdBy": x.createdBy,
              "createdOn": this.timezoneService.formatDateToString(x.createdOn),
              "Actions":'',
              "campaignType": x.campaignType,
              "contentType": x.contentType,
              "batchCount": x.batchCount,
              "batchExecutionThreshold": x.batchExecutionThreshold,
              "otaCampaignType": x.otaCampaignType,
              "priority": x.priority,
              "releaseNotes": ""
            }
          })
          this.campaignDetails = this.campaignDataSource.data;
          this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)
          this.campaignDataSource.data = [...this.campaignDataSource.data]
          //this.elementData = [...PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)]
          this.PAGES = this.campaignDataSource.data.length;
          this.totalCampaign = this.campaignDetails.length;
          this.spinnerService.hide()
          this.showTable = true;
        },
        error:(error) => {
          this.isFetchingData = false;
          this.spinnerService.hide()
          this.showTable = true;
          console.error("Error fetching campaign data:", error);
         
        },
        complete:()=>{
          this.spinnerService.hide()
          this.isFetchingData = false;
          this.showTable = true;
        }
      },
      
       
      );
  }

  campaignForAdmin(filter_criteria){
    //this.isFetchingData = true;
    this.campaignResourceService.getAllCampaignDataForAdminByFilterCriteriaUsingPOST(
      {
        filterCriteria: filter_criteria
      } as any, 0, 2000)?.subscribe({
        next:(x: any) => {
          this.isFetchingData = false;
          if(!x.content.length){
            return;
          }

          // x.content.sort((a: any, b: any) => b.createdOn.localeCompare(a.createdOn));
          // this.clickedCampaignId = x.content[0].campaignId;
          // this.campaignDataSource.data = x.content.map(x => {
          //   return {
          //     data: { id: x?.campaignId, 'packageTitle':x?.pkgTitle, vehicleType:x?.vehicleType, deviceType:x?.targetType, pkgVersionId:x?.packageVersionId	},
          //     "Name": x.title,
          //     "Campaign ID": x.campaignId,
          //     "Description": (x.description === null || x.description === undefined) ? 'NA' : x.description,
          //     "Target Vehicle/<br/>Device Type": x?.vehicleType + " - " + x?.targetType,
          //     "Device Count": x.deviceCount,
          //     "Campaign Status": x.status,
          //     "Created By": x.createdBy,
          //     "Date": this.timezoneService.formatDateToString(x.createdOn),
          //     "Actions":'',
          //     "Campaign Type": x.campaignType,
          //     "Content Type": x.contentType,
          //     "Batch Count": x.batchCount,
          //     "Batch Executation Threshold": x.batchExecutionThreshold,
          //     "OTA Campaign Type": x.otaCampaignType,
          //     "Priority": x.priority,
          //   }
          // });
          // // this.campaignDataSourcePage = x.content.map(x => {
          // //   return {
          // //     data: { id: x.campaignId, 'packageTitle':x.pkgTitle, vehicleType:x?.vehicleType, deviceType:x?.targetType  },
          // //     "title": x.title,
          // //     "campaignId": x.campaignId,
          // //     "description": (x.description === null || x.description === undefined) ? 'NA' : x.description,
          // //     "vehicleType": x?.vehicleType + " - " + x?.targetType,
          // //     "deviceCount": x.deviceCount,
          // //     "status": x.status,
          // //     "createdBy": x.createdBy,
          // //     "createdOn": this.timezoneService.formatDateToString(x.createdOn),
          // //     "Actions":'',
          // //     "campaignType": x.campaignType,
          // //     "contentType": x.contentType,
          // //     "batchCount": x.batchCount,
          // //     "batchExecutionThreshold": x.batchExecutionThreshold,
          // //     "otaCampaignType": x.otaCampaignType,
          // //     "priority": x.priority,
          // //     "releaseNotes": ""
          // //   }
          // // })
          // this.campaignDetails = this.campaignDataSource.data;
          // //this.campaignDataSource.data = PaginationComponent.processPages(this.campaignDataSource.data, this.PAGES, this.PER_PAGE)
          // //this.campaignDataSource.data = [...this.campaignDataSource.data]
          // //this.elementData = [...PaginationComponent.processPages(this.campaignDataSourcePage, this.PAGES, this.PER_PAGE)][0]
          // //this.rowData = this.campaignDataSource.data[0];
          // //this.PAGES = this.campaignDataSource.data.length;
          // this.totalCampaign = this.campaignDetails.length;
          // this.spinnerService.hide()
          this.totalCampaign = x?.totalElements || 0;
          this.getCampaignData();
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

  getCampaignCounts(){
    this.campaignResourceService.getCampaignCountStatusWiseUsingGET()?.subscribe({next:response=>{
      this.campaignCounts = response;
      this.totalCampaign = Object.values(response).reduce((sum, value) => sum + value, 0);
    },
    error:err=>{
      console.error(err);
    }
  })
  }

  getAllCampaigns() {
    this.getCampaignCounts();
    let filter_criteria =  `{\"$and\":[{\"\content_type":\"SOFTWARE\"}]}`;
    if(!this.intercom.getPersist('userData')?.authorities?.includes(UserAuthorityPaccarPoc.CAMPAIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY)){
      filter_criteria=`{\"$and\":[{\"\content_type":\"SOFTWARE\"},{\"\login":\"${this.intercom.getPersist('userData')?.login}\"}]}`
      //this.campaignForNonAdmin(filter_criteria);
    this.elementData = [];
    this.spinnerService.hide()
    this.isFetchingData = false;
      return;
    }
    //this.getCampaignData();
    // this.campaignForAdmin(filter_criteria);

    this.getCampaignData();
  }

  afterSelectingPageSize(event) {
    this.PER_PAGE = event.value;    
    this.getCampaignData();
    this.elPagination.resetPage();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
    this.getCampaignData();
  }

  updateSearchModel($event: string, type) {
    const text = $event.toLowerCase();
    if (text) {
      if (type === 'campaign') {
        this.filteredCampaignDataSource = this.campaignDetails.filter((x: any) => {
          if (x["Name"]?.toLowerCase().includes(text)) {
            return x;
          }
        })
      }
    } else {
      this.filteredCampaignDataSource = undefined
    }
  }

  onCheckClicked(event) {
    const clickedCampaignId = event.data.id;
    const isSelected = this.selectedItems.some(item => item.data.id === clickedCampaignId);

    if (!isSelected) {
      this.selectedItems.push({ data: { id: clickedCampaignId } });
    } else {
      this.selectedItems = this.selectedItems.filter(item => item.data.id !== clickedCampaignId);
    }
  }

  onApproveRejectClick(selectedItems) {
    const dialogRefProcessing = this.dialog.open(PopupComponent, {
      data: {
        title: `Please wait while campaign is ${
          selectedItems.data.description.toLowerCase().includes("approve")
            ? "approving"
            : "rejecting"
        }`,
        description: "Processing…",
        progressTitle: "",
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
    });

    const campaignApprovalRejectionPayload:ApprCampReqDTO = {
      "action": selectedItems.data.description.toLowerCase().includes('approve')?'APPROVE':'REJECT',
      "campaignId": +selectedItems.data.element.data.id,
      "remark": selectedItems.reason
    };
    this.campaignResourceService.approveCampaignUsingPOST(campaignApprovalRejectionPayload)?.subscribe({
      next:(response) => {
        dialogRefProcessing?.close();
        const dialogRefSuccess = this.dialog.open(PopupComponent, {
          data: {
            title: 'Success',
            description: `Campaign  ${
              selectedItems.data.description.toLowerCase().includes("approve")
                ? "approved"
                : "rejected"
            } successfully!`,
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.SUCCESS
          },
        });
        setTimeout(() => {
          dialogRefSuccess?.close();
        }, 3000);
        this.getAllCampaigns();
        this.getCampaignData();
      },
      error: (error) => {
        console.error('Error occurred while approving campaigns:', error);
        dialogRefProcessing?.close();
        const dialogRefError = this.dialog.open(PopupComponent, {
          data: {
            title: 'Error',
            description: 'Error occurred while approving campaigns.',
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.ERROR
          },
        });
        setTimeout(() => {
          dialogRefError?.close();
        }, 2000);
      }
    });
  }

  onSelectionChanged(isSelected: boolean) {
    this.isSelected = isSelected;
  }

  afterSelectingDropdown(event) {
    if (event) {
      this.displayedCols = [...event.split(',')];
    } else {
      this.displayedCols = [...this.defaultCols];
    }
    this.campaignOptions.forEach(item => {
      if(this.displayedCols.includes(item.key)) {
        item.selected = true;
      } else {
        item.selected = false;
      }
    })
    let fitlerColumn = []
    this.customColumns.forEach(item => {
      if(item.field === 'filter'){
        item.visible = true;
      }else{
        if(this.displayedCols.includes(item.header)) {
          item.visible = true
        }else{
          item.visible = false
        }
      }
      fitlerColumn.push(item)
    })
    this.customColumns = [...fitlerColumn]    
    //this.customColumns = [...selectedColumn]
    
  }

  setSortedData(event){
    this.campaignDataSource.data = [...event]
  }

  onReleaseNoteClicked(event:any){
    // this.intercom.showToaster('Release Notes', 'Please enter valid data for input fields', TOASTER_TYPES.SUCCESS);
    if(event.data.pkgVersionId !== undefined && event.data.pkgVersionId !== null && event.data.pkgVersionId !== "NA" ){
      this.selectedPackageVersionId = event.data.pkgVersionId;
      this.packageCreationResourceService.getPackageVersionByIdV3UsingGET(parseInt(event.data.pkgVersionId)).subscribe((data:any)=>{
        let swDescirption = ""
        let releaseNote = data?.releaseNote.replace(/,/g, "\r\n");
        let editedDate = data?.updatedAt || data?.createdAt;
        const dialogRef = this.dialog.open(PopupComponent, {
          data: {
            title: 'Release Notes',
            description: releaseNote,
            editedDate:this.timezoneService.formatDateToString(editedDate),
            editedBy:data?.updatedBy || data?.createdBy,
            type:TOASTER_TYPES.NOTES_EDIT
          }
        });
        dialogRef.afterClosed().subscribe(result => {
          if(result?.releaseNote){
            this.packageCreationResourceService.updateReleaseNotesUsingPUT({ 
              'packageVersionId': this.selectedPackageVersionId,
              'releaseNote': result?.releaseNote
          }).subscribe(
            (data)=>{
              this.intercom.showToaster('Success', 'Updated the release notes for the selected software pacakge.', TOASTER_TYPES.INFO);
            },(error)=>{
              this.intercom.showToaster('Failed', 'Unable to update release notes for the selected software pacakge.', TOASTER_TYPES.ERROR);
            }
          )
          }
        });
      },(error)=>{
        this.intercom.showToaster('Failed', 'Unable to get release notes for the selected software pacakge.', TOASTER_TYPES.ERROR);
      })
    }else{
      this.intercom.showToaster('Failed', 'Unable to get release notes for the selected software pacakge.', TOASTER_TYPES.ERROR);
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

transformSortingObject(source) {
  if(source?.direction !== null && source?.direction !== undefined && source?.direction !== ""){
    return [{
      direction: source.direction,  // Keep direction value as is
      field: source.active          // Assign active value to field
  }];
  }else{
    return [{direction: "desc", field: "createdOn"}];
  }
  
}

//{"contentType":"software","customerId":6,"filterMap":{"title":{"field":"title","value":"honda"},"status":{"field":"status","value":"finished"}},"page":{"page":0,"size":10},"sortList":[{"direction":"desc","field":"createdOn"}]}

getCampaignData(){
  this.isFetchingData = true;
  this.spinnerService.show()
  let payload = {"contentType":"SOFTWARE",
    "filterMap":this.searchCondition,"page":{"page":this.CURR_PAGE -1,"size":this.PER_PAGE},"sortList":[...this.sortCondition]}
  this.campaignResourceService.getAllCampaignDataByFilterCriteriaNewUsingPOST(payload).subscribe((data : any)=>{
    this.elementData = data?.content?.map(x => {
      return {
        data: { id: x?.campaignId, 'packageTitle':x?.pkgTitle, vehicleType:x?.vehicleType, deviceType:x?.targetType, pkgVersionId:x?.packageVersionId	}, 
        "title": x.title,
        "id": x.campaignId,
        "description": (x.description === null || x.description === undefined) ? 'NA' : x.description,
        "vehicleType":  x?.vehicleType, 
        "targetType": x?.targetType,
        "deviceCount": x.deviceCount,
        "status": x.status,
        "createdBy": x.createdBy,
        "createdOn": this.timezoneService.formatDateToString(x.createdOn),
        "Actions":'',
        "campaignType": x.campaignType,
        "contentType": x.contentType,
        "batchCount": x.batchCount,
        "batchExecutionThreshold": x.batchExecutionThreshold,
        "otaCampaignType": x.otaCampaignType,
        "priority": x.priority,
        "releaseNotes": ""
      }
    }) 
    this.PAGES = data?.totalPages || 1;
    this.isFetchingData = false;
    this.spinnerService.hide()
  },error=>{
    this.elementData = [];
    this.spinnerService.hide()
    this.isFetchingData = false;
  })
}

onSortTriggerClicked(event:any){  
  this.sortCondition = this.transformSortingObject(event)
  this.CURR_PAGE = 1;  
  this.getCampaignData();
  this.elPagination?.resetPage();
}

onSearchTriggerClicked(event:any){  
  this.searchCondition = this.transformSearchPayload(event)
  this.CURR_PAGE = 1;  
  this.getCampaignData();
  this.elPagination?.resetPage();
}

}
