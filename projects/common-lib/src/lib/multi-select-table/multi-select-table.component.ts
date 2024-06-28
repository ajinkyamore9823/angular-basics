import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-multi-select-table',
  templateUrl: './multi-select-table.component.html',
  styleUrls: ['./multi-select-table.component.scss']

})
export class MultiSelectTableComponent implements OnInit {

  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public cols = [];
  @Input() public showCheckbox: boolean = true;

  @ViewChild('menu') menu;
  @Input() public showMenu = false;

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  selectedCols = [];

  selectedTableColumn: any = "4 : Columns Selected";

  keyCol = {
    serialNo: "DEVICE ID",
    connectionState: "CONNECTION STATE",
    operationalStatus: "OPERATIONAL STATUS",
    faultStatus: "FAULT STATE",
    "activeFaults": "FAULT CODES",
    "hierarchy.agencyName": "AGENCY NAME",
    "hierarchy.operatorName": "OPERATOR NAME",
    "hierarchy.facilityName": "FACILITY NAME",
    "hierarchy.busId": "BUS ID",
    "hierarchy.position": "POSITION",
    "hierarchy.stationName": "STATION NAME",
    "hierarchy.subStationName": "SUB STATION NAME",
    "hierarchy.positionName": "STATION DEVICE POSITION",
    "hierarchy.arrayName": "GATE ARRAY",
    "hierarchy.arrayPosition": "ARRAY POSITION"
  }

  selectCols = [{
    name: 'Device ID',
    value: 'serialNo',
    selected: true
  },
  {
    name: 'Operational Status',
    value: 'operationalStatus',
    selected: true
  },
  {
    name: 'Fault Codes',
    value: 'activeFaults',
    selected: true
  },
  {
    name: 'Agency Name',
    value: 'hierarchy.agencyName',
    selected: true
  },
  {
    name: 'Operator Name',
    value: 'hierarchy.operatorName'
  },
  {
    name: 'Facility Name',
    value: 'hierarchy.facilityName'
  },
  {
    name: 'Bus ID',
    value: 'hierarchy.busId'
  },
  {
    name: 'Position',
    value: 'hierarchy.position'
  },
  {
    name: 'Station Name',
    value: 'hierarchy.stationName'
  },
  {
    name: 'Sub Station Name',
    value: 'hierarchy.subStationName'
  },
  {
    name: 'Station Device Position',
    value: 'hierarchy.positionName'
  },
  {
    name: 'Gate Array Name',
    value: 'hierarchy.arrayName'
  },
  {
    name: 'Array Postiion',
    value: 'hierarchy.arrayPosition'
  }
  ];

  constructor() {
    this.cols = ['serialNo', 'operationalStatus', 'hierarchy.agencyName', 'activeFaults']
  }
  ngOnInit(): void {
    console.log('######################',this)
  }
  getRowClass = (row) => {
    return {
    };
  }

  @Output() setSelected = new EventEmitter<any>();

  getCellClass({ row, column, value }): any {
    let colorCodes = {}
    if (row.operationalStatus == "In Operation" && row.faultStatus == "None") {
      colorCodes['ind-green'] = true;
    }
    if (row.operationalStatus == "Not in operation" && row.faultStatus == "None") {
      colorCodes['ind-yellow'] = true;
    }
    if (row.operationalStatus == "In Operation" && row.faultStatus == "Degraded") {
      colorCodes['ind-orange'] = true;
    }
    if (row.operationalStatus == "Not in operation" && row.faultStatus == "Degraded") {
      colorCodes['ind-orange'] = true;
    }
    if (row.operationalStatus == "In Operation" && row.faultStatus == "Out of Service") {
      colorCodes['ind-red'] = true;
    }
    if (row.operationalStatus == "Not in operation" && row.faultStatus == "Out of Service") {
      colorCodes['ind-red'] = true;
    }
    if (row.connectionState == "Offline") {
      colorCodes['ind-grey'] = true;
    }
    return colorCodes;
  }
  /*
    // jscpd:ignore-start
*/
  fetch(cb) {
    const req = new XMLHttpRequest();
    req.open('GET', `assets/data/company.json`);

    req.onload = () => {
      cb(JSON.parse(req.response));
    };

    req.send();
  }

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
    // jscpd:ignore-end
  */

  add() {
    this.selected.push(this.rows[1], this.rows[2]);
  }

  update() {
    this.selected = [this.rows[1], this.rows[3]];
  }

  remove() {
    this.selected = [];
  }

  colorCode(row: any) {
    let colorCodes = {}
    if (row.operationalStatus == "In Operation" && row.faultStatus == "None") {
      colorCodes['ind-green'] = true;
    }
    if (row.operationalStatus == "Not in Operation" && row.faultStatus == "None") {
      colorCodes['ind-yellow'] = true;
    }
    if (row.operationalStatus == "In Operation" && row.faultStatus == "Degraded") {
      colorCodes['ind-orange'] = true;
    }
    if (row.operationalStatus == "Not in Operation" && row.faultStatus == "Degraded") {
      colorCodes['ind-orange'] = true;
    }
    if (row.operationalStatus == "In Operation" && row.faultStatus == "Out of Service") {
      colorCodes['ind-red'] = true;
    }
    if (row.operationalStatus == "Not in Operation" && row.faultStatus == "Out of Service") {
      colorCodes['ind-red'] = true;
    }
    if (row.connectionState == "Offline") {
      colorCodes['ind-grey'] = true;
    }
    return colorCodes;
  }

  addn() {
    this.rows[0]['isChecked'] = true;
    this.selected.push(this.rows[0], this.rows[3])
    this.selected = [...this.selected]
  }

  checkVal(val: string) {
    if (Array.isArray(val) && val.length > 0) {
      return val;
    } else {
      return 'None'
    }
  }

  getTitle(row) {
    return `Logical DeviceId: ${row.logicalDeviceId}\r\nFacility Name: ${row.hierarchy.facilityName}\r\nBus Id: ${row.hierarchy.busId}\r\nDevice Position: ${row.hierarchy.position}`
  }

  afterColSelect(event) {
    console.log(event);
    this.cols = [...event.split(',')];
  }
}
