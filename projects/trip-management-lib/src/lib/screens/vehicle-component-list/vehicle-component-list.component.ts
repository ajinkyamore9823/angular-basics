import { Component, OnInit } from '@angular/core';
import { DownloadPopupComponent } from '../../components/download-popup/download-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-vehicle-component-list',
  templateUrl: './vehicle-component-list.component.html',
  styleUrls: ['./vehicle-component-list.component.scss']
})
export class VehicleComponentListComponent implements OnInit {

  ALPHABETICAL_ORDER = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.ALPHABETICAL_ORDER';
  RUL_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_LOW';
  RUL_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.RUL_HIGH';
  VERSION_LOW = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_LOW';
  VERSION_HIGH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.VERSION_HIGH';

  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) { }

  mainContentOptions = {
    tabs: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.COMPONENTS_LIST'],
  };
  sortFilterArray = [this.ALPHABETICAL_ORDER, this.RUL_LOW, this.RUL_HIGH, this.VERSION_LOW, this.VERSION_HIGH];
  activeSortBy: string | null = null;
  isResetActiveForActive = false;
  components = [
    { name: 'Traction Control System', version: 'V1.0', remaining: '7K - 9K Miles Remaining', status: 'critical', progress: 9, isGraphAvailable: false },
    { name: 'Throttle Position Sensor', version: 'V3.0', remaining: '25K - 30K Miles Remaining', status: 'bad', progress: 15, isGraphAvailable: false  },
    { name: 'HVAC Systems', version: 'V2.0', remaining: '120K - 140K Miles Remaining', status: 'bad', progress: 19, isGraphAvailable: false  },
    { name: 'Engine Oil', version: 'V3.0', remaining: '120K - 140K Miles Remaining', status: 'bad', progress: 19, isGraphAvailable: true  },
    { name: 'Lithium Ion Battery', version: 'V1.0', remaining: '30K - 40K Miles Remaining', status: 'bad', progress: 20, isGraphAvailable: false  },
    { name: 'Power Steering Pump', version: 'V1.0', remaining: '50K - 60K Miles Remaining', status: 'ok', progress: 40, isGraphAvailable: false  },
    { name: 'High Voltage Battery', version: 'V3.0', remaining: '120K - 140K Miles Remaining', status: 'ok', progress: 55, isGraphAvailable: true  },
    { name: 'Traction (EV) Batteries', version: 'V2.0', remaining: '85K - 100K Miles Remaining', status: 'ok', progress: 55, isGraphAvailable: false  },
    { name: 'Ignition Switch', version: 'V1.0', remaining: '120K - 140K Miles Remaining', status: 'ok', progress: 55, isGraphAvailable: false  },
    { name: 'On Board Charger', version: 'V2.0', remaining: '120K - 140K Miles Remaining', status: 'good', progress: 70, isGraphAvailable: false  },
    { name: 'E-Power Train', version: 'V1.0', remaining: 'Life Time', status: 'good', progress: 80, isGraphAvailable: false  },
    { name: 'Power Inverter', version: 'V1.0', remaining: '100K - 110K Miles Remaining', status: 'good', progress: 80, isGraphAvailable: false  },
    { name: 'Electric Motor', version: 'V1.0', remaining: '250K - 270K Miles Remaining', status: 'good', progress: 85, isGraphAvailable: false  },
    { name: 'Electric Power Steering', version: 'V1.0', remaining: '270K - 290K Miles Remaining', status: 'good', progress: 90, isGraphAvailable: true  },
    { name: 'Transmission Control Module (TCM)', version: 'V2.0', remaining: 'Life Time', status: 'good', progress: 85, isGraphAvailable: false  },
    { name: 'Thermal System', version: 'V1.0', remaining: '90K - 100K Miles Remaining', status: 'good', progress: 90, isGraphAvailable: false  },
    { name: 'DC Converter', version: 'V1.0', remaining: '270K - 290K Miles Remaining', status: 'good', progress: 90, isGraphAvailable: false  }
  ]

  filteredComponents = [...this.components];
  activeFilterStatus: string | null = null;


  ngOnInit(): void {
  }

  sortData() {
    let arrayToSort = this.filteredComponents;

    switch (this.activeSortBy) {
      case this.ALPHABETICAL_ORDER:
        arrayToSort.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case this.RUL_LOW:
        arrayToSort.sort((a, b) => a.progress - b.progress);
        break;
      case this.RUL_HIGH:
        arrayToSort.sort((a, b) => b.progress - a.progress);
        break;
      case this.VERSION_LOW:
        arrayToSort.sort((a, b) => a.version.localeCompare(b.version));
        break;
      case this.VERSION_HIGH:
        arrayToSort.sort((a, b) => b.version.localeCompare(a.version));
        break;
      default:
        arrayToSort.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    this.filteredComponents = arrayToSort;
  }

  filterClickHandle(item: string): void {
    this.activeSortBy = item;
    this.sortData();
    this.isResetActiveForActive = true;
  }

  resetFilter(type: string): void {
    if (type === 'active') {
      this.activeSortBy = null;
      this.isResetActiveForActive = false;
      this.filteredComponents = [...this.components];
      this.activeFilterStatus = null;
    } else if (type === 'status') {
      this.activeFilterStatus = null;
      this.filteredComponents = [...this.components];
      this.sortData();
    }
  }


  filterByStatus(status: string): void {
    if (this.activeFilterStatus === status) {
      this.resetFilter('status');
    } else {
      this.activeFilterStatus = status;
      this.filteredComponents = this.components.filter(component => component.status === status);
      this.sortData(); // Sort the filtered components
    }
  }

  onDownloadClick() {
    const dialogRef = this.dialog.open(DownloadPopupComponent, {
      data: {
        action : 'compList',
        msg : 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.VEHICLE_COMPONENT_LIST.YOU_ARE_ABOUT',
        vinId : '1N4AL11D96C260042'
      },
      backdropClass: "blur-background"
    });
    dialogRef.afterClosed().subscribe(result => { });
  }

  onBackClick() {
    this.router.navigate(['screens/trip-mgmt/vehicle-monitoring']);
  }
}
