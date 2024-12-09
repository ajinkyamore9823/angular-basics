import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterEvent } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { TblScheduleControllerService, GeofenceUserMappingControllerService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']

})
export class DataTableComponent implements OnInit {

  PLEASE_WAIT = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PLEASE_WAIT';
  SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SUCCESS';
  UNMAPIING_USER_GEO = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.UNMAPIING_USER_GEO';
  USER_UNMAPPED_TO_GEO = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.USER_UNMAPPED_TO_GEO';
  GEO_USER_UNMAP_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_USER_UNMAP_FAILED';
  GEO_USER_UNMAP_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEO_USER_UNMAP_FAILED_DUE';
  SCHEDULE_DELETION_PROGRESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_DELETION_PROGRESS';
  SCHEDULE_DELETED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_DELETED_SUCCESS';
  SCHEDULE_DELETION_FAILED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_DELETION_FAILED';
  SCHEDULE_DELETION_FAILED_DUE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_DELETION_FAILED_DUE';
  SCHEDULE_UPDATION_PROGRESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_UPDATION_PROGRESS';
  SCHEDULE_DEACTIVATED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_DEACTIVATED_SUCCESS';
  SCHEDULE_ACTIVATED_SUCCESS = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SCHEDULE_ACTIVATED_SUCCESS';
  ACCESS_DENIED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION';


  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public cols = [];
  @Input() public selectCols: any = [];
  @Input() public showCheckbox: boolean = true;

  @ViewChild('menu') menu;
  @Input() public showMenu = false;
  // Flag to display Assigned Users table
  @Input() public viewUsers: boolean = false;
  @Input() public reportView: boolean = false;
  @Input() public violationReport: boolean =false;

  @Output() rowsChange = new EventEmitter<any[]>();
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  selectedCols = [];

  selectedTableColumn: any = "6 : Columns Selected";
  actions = [
    { name: 'Edit', icon: 'edit' },
    { name: 'Delete', icon: 'delete' }
  ];

  keyCol = {};
  selectedGeofence: any ;
  isActive: boolean = true;
  selectedUser:any
  allUsers: any[];
  // selectCols = [{
  //   name: 'Agency Name',
  //   value: 'agencyName',
  //   selected: true
  // },
  // {
  //   name: 'Geographical Area',
  //   value: 'geographicalArea',
  //   selected: true
  // },
  // {
  //   name: 'Customer Id',
  //   value: 'customerId',
  //   selected: true
  // }
  // ];

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private intercom: IntercomService,
    private tblScheduleControllerService:TblScheduleControllerService,
    private geofenceUserMappingController:GeofenceUserMappingControllerService,
    private translateService: TranslateService

  ) { }

  ngOnInit(): void {
    if (this.viewUsers) {
      // Assigned Users table columns
      this.keyCol = {
        'username': 'User Name',
        'email': 'Email',
      }
      this.cols = ['username', 'email',' '];
    } else if (this.reportView) {
      // Schedule Report table columns
      this.keyCol = {
        'scheduleName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NAME',
        'frequency': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.FREQUENCY',
        "recepientEmail": 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SEND_TO',
        'startDate': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.START_DATE',
        'endDate': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.END_DATE',
        'status': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.STATUS',
        'actions': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACTIONS'
      }
      this.cols = ['scheduleName', 'frequency', "recepientEmail", 'startDate', 'endDate', 'Status', 'actions'];
    } else if(this.violationReport) {
      this.keyCol = {
        'reportName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.REPORTED_NAME',
        'reportType':'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.REPORTED_TYPE',
        'generatedOn': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GENERATED_ON',
        "sms": 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SMS',
        'email': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.EMAIL',
        // 'notification': 'Notification',
        'download': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DOWNLOAD'
      }
      this.cols = ['reportName','reportType', 'generatedOn',"sms",'email','download'];
  } 
    else {
      // Violation Notifications table columns
      this.keyCol = {
        'assetId': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ASSET_ID',
        'assetType': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ASSET_TYPE',
        'geofenceId': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_ID',
        'geofenceName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_NAME',
        'violatedAt': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.REPORTED_ON',
        'violationType': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ALERT'
      }
      this.cols = ['assetId', 'assetType', 'geofenceId', 'geofenceName', 'violatedAt', 'violationType']
    }
  }

  getRowClass = (row) => {
    return {
    };
  }
  getAllGeofenceUsers(){
    this.geofenceUserMappingController.getListGeofenceUsersMappingByGeofenceIdUsingGET(this.selectedGeofence.geofenceId).subscribe((resp)=>{
      this.allUsers=resp
      console.log('geofenceAllUsers',resp)
    })
  }

  /*
    // jscpd:ignore-start
  */
  deleteUser(event: any) {
    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_unmapping_user_to_geo = this.translateService.instant (this.UNMAPIING_USER_GEO);
    const updated_success = this.translateService.instant (this.SUCCESS);
    const updated_user_unmapped_to_geo = this.translateService.instant (this.USER_UNMAPPED_TO_GEO);

    // const userId = event.id; 
    // Perform the deletion operation using the userId
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CONFIRM_GEO_USER_MAPPING",
        description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CONFIRM_GEO_USER_MAPPING_DESC'+event.username+'? ' ,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if(d?.data === "success"){
    this.intercom.showToaster(updated_please_wait, updated_unmapping_user_to_geo, TOASTER_TYPES.LOADING, 20);
     
    this.geofenceUserMappingController.deleteGeofenceUserMappingByUserIdUsingDELETE(event.geofenceId,event.userId).subscribe((resp) => {
      if(resp) {
        this.rowsChange.emit();
      let successMessage = resp.msg ? resp.msg : updated_user_unmapped_to_geo;
      this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
       } 
    }, (err) => {
      let errorDetail = err?.error?.detail||'undefined';
      let title = this.translateService.instant(this.GEO_USER_UNMAP_FAILED);
      let desc = this.translateService.instant(this.GEO_USER_UNMAP_FAILED_DUE, { errorDetail });
      if(err.status === 403){
        title = this.translateService.instant(this.ACCESS_DENIED);
        desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  } else{
    console.log("failure");
  }
  });
  }
  /*
    // jscpd:ignore-end
  */
  @Output() setSelected = new EventEmitter<any>();

  /*
    // jscpd:ignore-start
 */
  onSelect({ selected }) {
    console.log('Select Event', selected, this.selected);
    this.selected = selected;
    this.selected = this.selected.map(el => {
      el["isChecked"] = true;
      return el;
    })
    this.setSelected.next(this.selected)
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
  }


/*
    // jscpd:ignore-end
 */
  sendRowDetails(event: any) {
    console.log(event);
    this.setSelected.next(event)
  }

  // getTitle(row) {
  //   return `Logical DeviceId: ${row.logicalDeviceId}\r\nFacility Name: ${row.hierarchy.facilityName}\r\nBus Id: ${row.hierarchy.busId}\r\nDevice Position: ${row.hierarchy.position}`
  // }

  afterColSelect(event) {
    //console.log(event);
    //this.cols = [...event.split(',')];
    this.cols = event.split(',').map(col => col.trim()).filter(col => col !== '');
  }

  onEditSchedule(id: any) {

    this.router.navigateByUrl('/screens/vehicle-mgmt/edit-schedule/' + id);
    
  }

/*
    // jscpd:ignore-start
  */
  onDelete(event: any) {
    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_schedule_deletion_progress = this.translateService.instant (this.SCHEDULE_DELETION_PROGRESS);
    const updated_sucess = this.translateService.instant (this.SUCCESS);
    const updated_schedule_deleted_success = this.translateService.instant (this.SCHEDULE_DELETED_SUCCESS);
    const schedule_deletion_msg = this.translateService.instant('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CONFIRM_SCHEDULE_DELETION_DESC',{scheduleName:event.scheduleName})
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CONFIRM_SCHEDULE_DELETION",
        description: schedule_deletion_msg,
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: false
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_schedule_deletion_progress, TOASTER_TYPES.LOADING, 20);
        this.tblScheduleControllerService.deleteScheduleUsingDELETE(event.scheduleId).subscribe((resp: any) => {
          if(resp) {
            this.rowsChange.emit();
            let successMessage = resp.message ? resp.message : updated_schedule_deleted_success;
            this.intercom.showToaster(updated_sucess, successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, 
        (err) => {
          let errorDetail = err?.error?.detail||'undefined';
          let title = this.translateService.instant(this.SCHEDULE_DELETION_FAILED);
          let desc = this.translateService.instant(this.SCHEDULE_DELETION_FAILED_DUE, { errorDetail });
          if(err.status === 403){
            title = this.translateService.instant(this.ACCESS_DENIED);
            desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
        console.log("failure");
      }
    });
  }
  /*
    // jscpd:ignore-end
  */


  onToggleClick(event: MouseEvent): void {
    event.preventDefault();
  }
  scheduleStatus(item:any, event: any) {
    const updated_please_wait = this.translateService.instant (this.PLEASE_WAIT);
    const updated_schedule_updation_progress = this.translateService.instant (this.SCHEDULE_UPDATION_PROGRESS);
    const updated_success = this.translateService.instant (this.SUCCESS);
    const updated_schedule_deactivated_success = this.translateService.instant (this.SCHEDULE_DEACTIVATED_SUCCESS);
    const updated_schedule_activated_success = this.translateService.instant (this.SCHEDULE_ACTIVATED_SUCCESS);

    event.preventDefault();
    this.intercom.showToaster(updated_please_wait, updated_schedule_updation_progress, TOASTER_TYPES.LOADING, 20);
    if(item.status === 'ACTIVE') {
      this.tblScheduleControllerService.deactivateScheduleUsingPUT(item.scheduleId).subscribe((resp: any) => {
      if(resp) {
        this.rowsChange.emit();
        let successMessage = resp.message ? resp.message : updated_schedule_deactivated_success;
        this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
        }
      });
    }
    else {
      this.tblScheduleControllerService.activateScheduleUsingPUT(item.scheduleId).subscribe((resp: any) => {
      if(resp) {
        this.rowsChange.emit();
        let successMessage = resp.message ? resp.message : updated_schedule_activated_success;
        this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
      }
      });
    }
  }
}
