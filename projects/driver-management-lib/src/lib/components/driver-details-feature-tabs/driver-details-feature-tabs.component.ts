import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { DriverDetailsOptions } from '../../enums/driver-details.enum';

@Component({
  selector: 'lib-driver-details-feature-tabs',
  templateUrl: './driver-details-feature-tabs.component.html',
  styleUrls: ['./driver-details-feature-tabs.component.scss']
})
export class DriverDetailsFeatureTabsComponent implements OnInit {

  @Input() activeOption: DriverDetailsOptions;
  @Input() finalDriverScore : number;
  @Input() tripCount:number;
  @Input() vehicleCount:number;
  @Input() AlertCount:number;
  @Input() totalDistance:number;
  @Input() faultCount:number;
  @Input() userPreDistance:any;

  @Output() optionEmitter: EventEmitter<DriverDetailsOptions> = new EventEmitter<DriverDetailsOptions>();
  constructor() { }

  ngOnInit(): void {
  }

  selectOption(option: string) {
    let x = <DriverDetailsOptions>option;
    console.log(x, typeof x)
    this.optionEmitter.emit(<DriverDetailsOptions>option);
  }

}
