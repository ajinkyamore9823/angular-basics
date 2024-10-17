import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-multi-select-table-vehicle',
  templateUrl: './multi-select-table-vehicle.component.html',
  styleUrls: ['./multi-select-table-vehicle.component.scss']
})
export class MultiSelectTableVehicleComponent implements OnInit {

  @Input() public rows = [];
  @Input() public vehicleCols = [];
  @Input() public showCheckbox: boolean = true;
  listOfSelectedVehicles = [];
  high: string[];
  medium: string[];
  LICENCE_NUMBER = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LICENCE_NUMBER'
  VIN = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VIN'
  ENGINE_NUMBER = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENGINE_NUMBER'

  keyCol: any;
  @ViewChild('menu') menu;
  @Input() public showMenu = false;

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  selectedCols = [];

  selectedTableColumn: any = "3 : Columns Selected";

  // keyCol = {
  //   chassisNo: this.translateService.instant(this.LICENCE_NUMBER),
  //   vin: this.translateService.instant(this.VIN),
  //   engineNo: this.translateService.instant(this.ENGINE_NUMBER),
  //   "tblVehicleType.vehicleType": "VEHICLE TYPE",
  //   "tblVehicleModel.make": "MAKE",
  // }

  selectCols = [
  {
    name: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LICENCE_NUMBER',
    value: 'chassisNo',
    selected: true
  },
  {
    name: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VIN',
    value: 'vin',
    selected: true
  },
  {
    name: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENGINE_NUMBER',
    value: 'engineNo',
    selected: true
  },
  {
    name: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_TYPE',
    value: 'vehicleType',
  },
  {
    name: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.MAKE',
    value: 'manufacturerName',
  },
  ];

  constructor(
    private translateService :TranslateService,
  ) {
    this.keyCol = {
      chassisNo: this.translateService.instant(this.LICENCE_NUMBER),
      vin: this.translateService.instant(this.VIN),
      engineNo: this.translateService.instant(this.ENGINE_NUMBER),
      "tblVehicleType.vehicleType": "VEHICLE TYPE",
      "tblVehicleModel.make": "MAKE",
    }
    this.vehicleCols = ['chassisNo','vin','engineNo']
   }

  ngOnInit(): void {
  }

  getRowClass = (row) => {
    return {
    };
  }
  @Output() onSelectVehicle = new EventEmitter<any>();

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
    this.vehicleCols = [...event.split(',')];
  }

   /*
    // jscpd:ignore-start
 */

  onCheckboxChangeFn(e){
    this.onSelectVehicle.emit(e)
    
  }

  getTitle(row) {
    return `Model: ${row.model}`
  }

  /*
    // jscpd:ignore-end
 */
  
}


