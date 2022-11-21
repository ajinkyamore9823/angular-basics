import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'device-card',
  templateUrl: './device-card.component.html',
  styleUrls: ['./device-card.component.scss']
})
export class DeviceCardComponent implements OnInit {
  @Input() public one: any;
  @Input() public allowSelection: any;
  // tslint:disable-next-line: no-output-on-prefix
  @Output() public onSelectDevice: EventEmitter<any> = new EventEmitter();
  @Input() dataViewOptions: any;
  @Input() isDrawerOpen: any
  constructor() { }

  ngOnInit(): void {
    // console.log('%%%%%%%%%%%%%%%%%%',this)
  }

  checkToShow(paramName) {
    console.log('param--',paramName);
    return this.dataViewOptions.includes(paramName)

  }
  onChecked(data) {
    data.isChecked = !data.isChecked;
    this.onSelectDevice.emit(data);
  }

  getConenctionColor() {
    return this.one.connectionState === 'Connected' ? 'connected-card' : 'offline-card';
  }
  getStyle() {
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
