import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['../../../../../device-management-lib/src/lib/components/data-device.scss']

})
export class DataTableComponent implements OnInit {

  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public cols = [];
  @Input() public selectCols:any = [];
  @Input() public showCheckbox: boolean = true;

  @ViewChild('menu') menu;
  @Input() public showMenu = false;

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  selectedCols = [];

  selectedTableColumn: any = "4 : Columns Selected";

  keyCol = {    
    'agencyId' : 'Agency ID',
    'agencyName' : 'Agency Name',
    'geographicalArea': 'Geographical Area',
    'operatorName' : 'Operator Name',
    'operatorTypeStatus' : 'Operator Type',
    'operatorId' : 'Operator Id',
    'facilityName' : 'Facility Name',
    'latitude' : 'Latitude',
    'longitude' : 'Longitude',
    'stationName' : 'Station Name',
    'stationId' : 'Station Id',
    'subStationName' : 'Sub Station Name',
    'subStationId' : 'Sub Station Id',
    'vehicleId' : 'Vehicle Id',
    'position': "Position",
    "arrayName" : 'Array Name',
    "devcieType" : "Device Type",
    "facilityId": "Facility Id",
    "customerId" : "Customer Id"
  }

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
