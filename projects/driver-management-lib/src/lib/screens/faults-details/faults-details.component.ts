import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-faults-details',
  templateUrl: './faults-details.component.html',
  styleUrls: ['./faults-details.component.scss']
})
export class FaultsDetailsComponent implements OnInit {

  dataSourceForSort= [];
  isDesc: boolean = false;
  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;

  constructor() { }
  faultdisplayedColumns: string[] = ['faults', 'vehicle Registration', 'date Time', 'information'];
  
  faultDataSource = new MatTableDataSource<any>([
    { faults: 'P0894', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Unexpected Mechanical Gear Disengagement (P0894)' },
    { faults: 'U0073', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'CAN Communication Bus 1 Off (U0073)' },
    { faults: 'P0725', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Engine Speed Sensor Circuit (P0725)' },
    { faults: 'P0123', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'pedal Position Sensor Circuit High Voltage (P0123)' },
    { faults: 'P0703', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Brake Switch Circuit (P0703)' },
    { faults: 'P0602', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'TCM Not Programmed (P0602)' },
    { faults: 'U0304', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Gear Shift Module 1 Incompatible (U0304)' },
    { faults: 'P0894', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Unexpected Mechanical Gear Disengagement (P0894)' },
    { faults: 'U0073', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'CAN Communication Bus 1 Off (U0073)' },
    { faults: 'P0725', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Engine Speed Sensor Circuit (P0725)' },
    { faults: 'P0123', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'pedal Position Sensor Circuit High Voltage (P0123)' },
    { faults: 'P0703', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Brake Switch Circuit (P0703)' },
    { faults: 'P0602', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'TCM Not Programmed (P0602)' },
    { faults: 'U0304', 'vehicle Registration': 'XH 801 AV', 'date Time': '21:45 2022-12-31', information: 'Gear Shift Module 1 Incompatible (U0304)' },

  ]);
  toggleShowFaults() {
    this.showFaults = !this.showFaults;
  }
showFaults=false;
  ngOnInit(): void {
  }

  sort(property) {
    this.isDesc = !this.isDesc; //change the direction      
    // this.column = property;      
    let direction = this.isDesc ? 1 : -1;
    if (property == 'Start Time' || property === 'End Time') {
      this.dataSourceForSort.sort((a, b) => {
        let aDate = new Date(a[property]).toISOString();
        let bDate = new Date(b[property]).toISOString();
        if (direction === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      this.dataSourceForSort.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * direction;
        }
        else if (a[property] > b[property]) {
          return 1 * direction;
        }
        else {
          return 0;
        }
      });
    }
    // console.log("sort",this.dataSourceForSort)      
    this.dataSourceForSort = [...this.dataSourceForSort]
    this.dataSourceForSort = PaginationComponent.processPages(this.dataSourceForSort, this.PAGES, this.PER_PAGE)
  }
 
  mouseEnter(e) {

  }
  mouseLeave(e) {

  }
}
