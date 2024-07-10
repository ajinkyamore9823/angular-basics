import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'data-table-lib',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']

})
/*
    // jscpd:ignore-start
 */
export class DataTableLibComponent implements OnInit {

  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public cols = [];
  @Input() public selectCols:any = [];
  @Input() public showCheckbox: boolean = true;

  @ViewChild('menu') menu;
  @Input() public showMenu = false;

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
/*
    // jscpd:ignore-end
 */

  selectedCols = [];

  selectedTableColumn: any = "4 : Columns Selected";

  /*
    // jscpd:ignore-start
  */
  keyCol = {    
    "filename" : "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.FILE_NAME",
    "date & time":"DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DATE_&_TIME",
    "uploadedBy":"DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.UPLOADED_BY",
    "uploadedOn":"CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.UPLOADED_ON",
    "download":"DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DOWNLOAD",
    
    "fileId":"CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FILE_ID",
    'serialNo' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SERIAL_NO',
    'agencyName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_NAME',
    'geographicalArea': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA',
    'operatorName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_NAME',
    'operatorTypeStatus' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_TYPE',
    'operatorId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
    'facilityName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_NAME',
    'latitude' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LATITUDE',
    'longitude' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LONGITUDE',
    'stationName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_NAME',
    'stationId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
    'subStationName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB-STATION_NAME',
    'subStationId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB-STATION_ID',
    'vehicleId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_ID',
    'position': "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.POSITION",
    'positionName': "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.POSITION",
    "arrayName" : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_NAME',
    "devcieType" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.DEVICE_TYPE",
    "facilityId": "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_ID",
    "customerId" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.CUSTOMER_ID",
    "logicalDeviceId": "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID",
    "arrayPosition" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_POSITION",
    "hostDevice" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.HOST_DEVICE",
    "hostDeviceId": "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.HOST_DEVICE_ID",
    "agencyId" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_ID",
    "arrayId":  "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_ID"
  }
/*
    // jscpd:ignore-end
  */
  constructor() {
    this.cols = ['agencyId','agencyName', 'geographicalArea', 'customerId']
  }
  ngOnInit(): void {
  }
  getRowClass = (row) => {
    return {
    };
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

  onActivate(event) {
    console.log('Activate Event', event);
  }

   /*
    // jscpd:ignore-start
 */
  sendRowDetails(event:any){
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
}
 /*
    // jscpd:ignore-end
 */
