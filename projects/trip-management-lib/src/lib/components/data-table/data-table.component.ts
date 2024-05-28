import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterEvent } from '@angular/router';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { TblScheduleControllerService, GeofenceUserMappingControllerService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']

})
export class DataTableComponent implements OnInit {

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
    private geofenceUserMappingController:GeofenceUserMappingControllerService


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
        'scheduleName': 'Name',
        'frequency': 'Frequency',
        "recepientEmail": 'Send To',
        'startDate': 'Start Date',
        'endDate': 'End Date',
        'status': 'Status',
        'actions': 'Actions'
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
        'assetId': 'VIN / Device Id',
        'assetType': 'Asset Type',
        'geofenceId': 'Geofence Id',
        'geofenceName': 'Geofence Name',
        'violatedAREPORTED_TYPEt': 'Reported On',
        'violationType': 'Alert'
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
  deleteUser(event: any) {
    
    // const userId = event.id; 
    // Perform the deletion operation using the userId
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Geofence User Mapping",
        description: 'Do you want to proceed with Geofence User UnMapping:'+event.username+'? ' ,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if(d?.data === "success"){
    this.intercom.showToaster('Please wait', `UnMapping User to geofence !`, TOASTER_TYPES.LOADING, 20);
     
    this.geofenceUserMappingController.deleteGeofenceUserMappingByUserIdUsingDELETE(event.geofenceId,event.userId).subscribe((resp) => {
      if(resp) {
        this.rowsChange.emit();
      let successMessage = resp.msg ? resp.msg : 'User are Unmapped to respective geofence !';
      this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
       } 
    }, (err) => {
      let title = 'GeoFence User Unmapping failed';
      let desc = `GeoFence User Unmapping failed due to "${err?.error?.detail}"`;
      if(err.status === 403){
        title = "Access Denied"
        desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  } else{
    console.log("failure");
  }
  });
  }
  @Output() setSelected = new EventEmitter<any>();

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



  sendRowDetails(event: any) {
    console.log(event);
    this.setSelected.next(event)
  }

  // getTitle(row) {
  //   return `Logical DeviceId: ${row.logicalDeviceId}\r\nFacility Name: ${row.hierarchy.facilityName}\r\nBus Id: ${row.hierarchy.busId}\r\nDevice Position: ${row.hierarchy.position}`
  // }

  afterColSelect(event) {
    console.log(event);
    this.cols = [...event.split(',')];
  }

  onEditSchedule(id: any) {

    this.router.navigateByUrl('/screens/trip-mgmt/edit-schedule/' + id);
    
  }


  onDelete(event: any) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Schedule Deletion",
        description: 'Do you want to proceed with deletion of Schedule: '+event.scheduleName+' ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Schedule deletion in progress !`, TOASTER_TYPES.LOADING, 20);
        this.tblScheduleControllerService.deleteScheduleUsingDELETE(event.scheduleId).subscribe((resp: any) => {
          if(resp) {
            this.rowsChange.emit();
            let successMessage = resp.message ? resp.message : 'Schedule deleted successfully !';
            this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
          }
        }, 
        (err) => {
          let title = 'Schedule Deletion Failed';
          let desc = `Schedule deletion failed due to "${err?.error?.detail}"`;
          if(err.status === 403){
            title = "Access Denied"
            desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
          }
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        });
      } else {
        console.log("failure");
      }
    });
  }


  onToggleClick(event: MouseEvent): void {
    event.preventDefault();
  }
  scheduleStatus(item:any, event: any) {
    event.preventDefault();
    this.intercom.showToaster('Please wait', `Schedule updation in progress !`, TOASTER_TYPES.LOADING, 20);
    if(item.status === 'ACTIVE') {
      this.tblScheduleControllerService.deactivateScheduleUsingPUT(item.scheduleId).subscribe((resp: any) => {
      if(resp) {
        this.rowsChange.emit();
        let successMessage = resp.message ? resp.message : 'Schedule deactivated successfully !';
        this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
        }
      });
    }
    else {
      this.tblScheduleControllerService.activateScheduleUsingPUT(item.scheduleId).subscribe((resp: any) => {
      if(resp) {
        this.rowsChange.emit();
        let successMessage = resp.message ? resp.message : 'Schedule activated successfully !';
        this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
      }
      });
    }
  }
}
