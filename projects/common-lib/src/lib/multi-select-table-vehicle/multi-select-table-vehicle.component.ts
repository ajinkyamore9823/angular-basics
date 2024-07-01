import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-multi-select-table-vehicle',
  templateUrl: './multi-select-table-vehicle.component.html',
  styleUrls: ['./multi-select-table-vehicle.component.scss']
})
export class MultiSelectTableVehicleComponent implements OnInit {

  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public vehicleCols = [];
  @Input() public showCheckbox: boolean = true;
  high: string[];
  medium: string[];

  @ViewChild('menu') menu;
  @Input() public showMenu = false;

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  selectedCols = [];

  selectedTableColumn: any = "3 : Columns Selected";

  keyCol = {
    chassisNo: "LICENCE NUMBER",
    vin: "VIN",
    engineNo: "ENGINE NUMBER",
    "tblVehicleType.vehicleType": "VEHICLE TYPE",
    "tblVehicleModel.make": "MAKE",
  }

  selectCols = [
  {
    name: 'Licence Number',
    value: 'chassisNo',
    selected: true
  },
  {
    name: 'VIN',
    value: 'vin',
    selected: true
  },
  {
    name: 'Engine Number',
    value: 'engineNo',
    selected: true
  },
  {
    name: 'Vehicle Type',
    value: 'tblVehicleType.vehicleType',
  },
  {
    name: 'Make',
    value: 'tblVehicleModel.make',
  },
  ];

  constructor() {
    this.vehicleCols = ['chassisNo','vin','engineNo']
   }

  ngOnInit(): void {
  }

  getRowClass = (row) => {
    return {
    };
  }
  @Output() setSelected = new EventEmitter<any>();

  getCellClass({ row, column, value }): any {
    this.high= ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219'];
    this.medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];
    let colorCodes = {}
    if (this.high.includes(row.vin)) {
      colorCodes['ind-red'] = true;
    } else if (this.medium.includes(row.vin)) {
      colorCodes['ind-orange'] = true;
    } else {
      colorCodes['ind-DarkLimeGreen'] = true;
    }
    return colorCodes;
  }

  afterColSelect(event) {
    console.log(event);
    this.vehicleCols = [...event.split(',')];
  }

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

  getTitle(row) {
    return `Model: ${row.tblVehicleModel.model}`
  }

  onActivate(event) {
    console.log('Activate Event', event);
  }
  /*
    // jscpd:ignore-end
 */
  
}


