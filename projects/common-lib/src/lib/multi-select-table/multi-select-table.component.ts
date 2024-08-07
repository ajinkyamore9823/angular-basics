import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { TranslateService } from '@ngx-translate/core';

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
  LOGICAL_DEVICE_ID = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID';
  BUS_ID = 'COMMON.BUS_ID';
  FACILITY_NAME = 'COMMON.FACILITY_NAME';
  DEVICE_POSITION = 'COMMON.DEVICE_POSITION';

  selectedTableColumn: any = "4 : Columns Selected";

  keyCol = {
    serialNo: "COMMON.DEVICE_ID_TITLE",
    connectionState: "COMMON.CONNECTION_STATE_TITLE",
    operationalStatus: "COMMON.OPERATIONAL_STATUS_TITLE",
    faultStatus: "COMMON.FAULT_STATE_TITLE",
    "activeFaults": "COMMON.FAULT_CODES_TITLE",
    "hierarchy.agencyName": "COMMON.AGENCY_NAME_TITLE",
    "hierarchy.operatorName": "COMMON.OPERATOR_NAME_TITLE",
    "hierarchy.facilityName": "COMMON.FACILITY_NAME_TITLE",
    "hierarchy.busId": "COMMON.BUS_ID_TITLE",
    "hierarchy.position": "COMMON.POSITION_TITLE",
    "hierarchy.stationName": "COMMON.STATION_NAME_TITLE",
    "hierarchy.subStationName": "COMMON.SUB_STATION_NAME_TITLE",
    "hierarchy.positionName": "COMMON.STATION_DEVICE_POSITION_TITLE",
    "hierarchy.arrayName": "COMMON.GATE_ARRAY_TITLE",
    "hierarchy.arrayPosition": "COMMON.ARRAY_POSITION_TITLE"
  }

  selectCols = [{
    name: 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.DEVICE_ID',
    value: 'serialNo',
    selected: true
  },
  {
    name: 'COMMON.OPERATIONAL_STATUS',
    value: 'operationalStatus',
    selected: true
  },
  {
    name: 'COMMON.FAULT_CODES',
    value: 'activeFaults',
    selected: true
  },
  {
    name: 'COMMON.AGENCY_NAME',
    value: 'hierarchy.agencyName',
    selected: true
  },
  {
    name: 'COMMON.OPERATIOR_NAME',
    value: 'hierarchy.operatorName'
  },
  {
    name: 'COMMON.FACILITY_NAME',
    value: 'hierarchy.facilityName'
  },
  {
    name: 'COMMON.BUS_ID',
    value: 'hierarchy.busId'
  },
  {
    name: 'COMMON.POSITION',
    value: 'hierarchy.position'
  },
  {
    name: 'COMMON.STATION_NAME',
    value: 'hierarchy.stationName'
  },
  {
    name: 'COMMON.SUB_STATION_NAME',
    value: 'hierarchy.subStationName'
  },
  {
    name: 'COMMON.STATION_DEVICE_POSITION',
    value: 'hierarchy.positionName'
  },
  {
    name: 'COMMON.GATE_ARRAY_NAME',
    value: 'hierarchy.arrayName'
  },
  {
    name: 'COMMON.ARRAY_POSITION',
    value: 'hierarchy.arrayPosition'
  }
  ];

  constructor(
    private translateService :TranslateService,
  ) {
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
    return `
      ${this.translateService.instant(this.LOGICAL_DEVICE_ID)} : ${row.logicalDeviceId}\r\n
      ${this.translateService.instant(this.FACILITY_NAME)} : ${row.hierarchy.facilityName}\r\n
      ${this.translateService.instant(this.BUS_ID)} : ${row.hierarchy.busId}\r\n
      ${this.translateService.instant(this.DEVICE_POSITION)} : ${row.hierarchy.position}
    `;
  }

  afterColSelect(event) {
    console.log(event);
    this.cols = [...event.split(',')];
  }
}
