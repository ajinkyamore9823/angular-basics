import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'device-card-poc',
  templateUrl: './device-card-poc.component.html',
  styleUrls: ['./device-card-poc.component.scss']
})
export class DeviceCardPocComponent implements OnInit {
  @Input() public one: any;
  @Input() public allowSelection: any;
  // tslint:disable-next-line: no-output-on-prefix
  @Output() public onSelectDevice: EventEmitter<any> = new EventEmitter();
  @Input() dataViewOptions: any;
  @Input() isDrawerOpen: any
  @Input() showVehicle: boolean = false;
  @Input() showVin:boolean = false;
  @Input() showInfoPopup: boolean = true;
  @Input() isCheckboxDisabled: boolean = false;  // New property
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];

  constructor() { }

  ngOnInit(): void {
    // console.log('%%%%%%%%%%%%%%%%%%',this)
  }

  checkToShow(paramName) {
    return this.dataViewOptions.includes(paramName)
  }
  onChecked(data) {
    data.isChecked = !data.isChecked;
    this.onSelectDevice.emit(data);
  }

  getConenctionColor() {
    return this.one.deviceConnectionStatus == 'CONNECTED' 
    || this.one.connectionState == 'CONNECTED' 
    || this.showVehicle ? 'connected-card' : 'offline-card';
  }
  getStyle() {
    if(this.showVehicle) {
      if(this.one && this.one.vin) {
        if (this.high.includes(this.one.vin)) {
          return '5px solid #df1e16'
        } else if (this.medium.includes(this.one.vin)) {
          return '5px solid #ffa400'
        } else {
          return '5px solid #239237'
        }
      }
    } else {
      if (this.one && this.one.operationalStatus && this.one.faultStatus) {
        if (this.one.operationalStatus.toLowerCase() === 'not in operation' && (this.one.faultStatus.toLowerCase() === 'none')) {
          return 'solid 5px #FFD600';
        }
        if (this.one.operationalStatus.toLowerCase() === 'in operation' && (this.one.faultStatus.toLowerCase() === 'none')) {
          return 'solid 5px #00B918';
        }
        // tslint:disable-next-line: max-line-length
        if ((this.one.operationalStatus.toLowerCase() === 'in operation' || this.one.operationalStatus.toLowerCase() === 'not in operation') && (this.one.faultStatus.toLowerCase() === 'degraded')) {
          return 'solid 5px orange';
        }
        // tslint:disable-next-line: max-line-length
        if ((this.one.operationalStatus.toLowerCase() === 'in operation' || this.one.operationalStatus.toLowerCase() === 'not in operation') && (this.one.faultStatus.toLowerCase() === 'out of service')) {
          return 'solid 5px #DF1E16';
        }
      }
    }
  }

  getDeviceSerialNo(value) {
    let response = 'NA';
    if(value.deviceSerialNo) {
      response = value.deviceSerialNo;
    } else if(value.serialNo) {
      response = value.serialNo;
    }
    return response;
  }
}
