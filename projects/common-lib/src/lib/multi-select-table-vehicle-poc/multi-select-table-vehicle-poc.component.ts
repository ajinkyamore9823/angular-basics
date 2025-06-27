import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-multi-select-table-vehicle-poc',
  templateUrl: './multi-select-table-vehicle-poc.component.html',
  styleUrls: ['./multi-select-table-vehicle-poc.component.scss']
})
export class MultiSelectTableVehiclePocComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() public rows: any[] = [];

  @Input() public selected = [];
  @Input() public vehicleCols = [];
  @Input() public showCheckbox: boolean = true;
  @Input() public showCampaignVehicle: boolean = false;
  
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

  @Output() setSelected = new EventEmitter<any>();
  @Output() onCheckBoxClicked = new EventEmitter<any>();
  @Output() onToggleDevices = new EventEmitter<any>();

  @ViewChild('myTable', { static: true }) table: any;
  expandedId = [];

  expandImg = 'img/plus_icon.svg';
  closeImg = 'img/delete_icon.svg';
  height: number;

  constructor(private cdr:ChangeDetectorRef) {
    this.vehicleCols = ['chassisNo','vin','engineNo']
   }
  ngAfterViewInit(): void {
  //  this.setSubRows();
  }
  ngOnChanges(changes: SimpleChanges): void {
    const updatedRows = changes.rows?.currentValue;
    if(updatedRows) {
      this.rows = updatedRows;
    }
   
      console.log('Rows in child:', this.rows);
      console.log('Type of rows:', typeof this.rows);
      console.log('Is Array:', Array.isArray(this.rows));
    
    
    // this.setSubRows();
  }

  ngOnInit(): void {
    if(this.showCampaignVehicle) {
      this.rows?.forEach(data => {
        data['tblVehicleModel'] = { 
          model: data.model,
          make: data.make
        };
      })
    }
  }

  getRowClass = (row) => {
    return {
    };
  }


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

  onSelect({ selected }) {
    this.rows.forEach((row)=>{
      row['isChecked'] = false;
    })
    
    this.selected = selected;
    this.selected = this.selected.map(el => {
      el["isChecked"] = true;
      return el;
    })
    this.setSelected.next(this.selected)
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
    this.onCheckBoxClicked.emit(this.rows);
  }

  getTitle(row) {
    return `Model: ${row.tblVehicleModel?.model}`
  }

  onActivate(event) {
  }


  toggleExpandRow(row) {
    row.toggled = !row?.toggled
    this.table.rowDetail.toggleExpandRow(row);
  }

   onDeviceCheckboxChange(row,device){
    device.isChecked = !device.isChecked;
    this.onToggleDevices.emit(row);
   }

   getHeight(){
    let height = 23;
    let maxRow = 0;
    
    this.rows?.forEach(row=>{
     if(row?.devices?.length > maxRow){
      maxRow = row?.devices?.length;
     }
    })

    height = height + 20 * (maxRow-1);
    return height;
   }
  
}


