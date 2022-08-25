import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'device-card',
  templateUrl: './device-card.component.html',
  styleUrls: ['./device-card.component.scss']
})
export class DeviceCardComponent implements OnInit {
  @Input() public one: any;
  // tslint:disable-next-line: no-output-on-prefix
  @Output() public onSelectDevice: EventEmitter<any> = new EventEmitter();
  constructor() { }

  ngOnInit(): void {
  }

  onChecked(data) {
    data.isChecked = !data.isChecked;
    this.onSelectDevice.emit(data);
  }
}
