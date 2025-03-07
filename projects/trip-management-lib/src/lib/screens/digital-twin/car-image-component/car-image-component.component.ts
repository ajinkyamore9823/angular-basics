import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

interface selectedComponentObjectForImage {
  frontRightTyre: string,
  frontLeftTyre: string,
  rearRightTyre: string,
  rearLeftTyre: string,
  batteryStatus: string,
  AbsStatus: string
}

@Component({
  selector: 'lib-car-image-component',
  templateUrl: './car-image-component.component.html',
  styleUrls: ['./car-image-component.component.scss'],
})

export class CarImageComponentComponent implements OnChanges {

  @Input() selectedComponent: selectedComponentObjectForImage;
  criticalStatusEnum = 'Critical';
  badStatusEnum = 'Bad';
  okStatusEnum = 'Ok';
  goodStatusEnum = 'Good';
  defaultStatusEnum = 'NA'

  frontRightTireColor = this.defaultStatusEnum;
  frontLeftTireColor = this.defaultStatusEnum;
  rearRightTireColor = this.defaultStatusEnum;
  rearLeftTireColor = this.defaultStatusEnum;

  frontRightDoorColor = this.defaultStatusEnum;
  frontLeftDoorColor = this.defaultStatusEnum;
  rearRightDoorColor = this.defaultStatusEnum;
  rearLeftDoorColor = this.defaultStatusEnum;

  batteryStatusColor = this.defaultStatusEnum;
  AbsStatusColor = this.defaultStatusEnum;
  invertorColor = this.defaultStatusEnum;
  headLightColor = this.defaultStatusEnum;

  ngOnChanges(changes: SimpleChanges) {
    console.log('in car component ---->>', this.selectedComponent);
    this.frontRightTireColor = this.selectedComponent.frontRightTyre;
    this.frontLeftTireColor = this.selectedComponent.frontLeftTyre;
    this.rearRightTireColor = this.selectedComponent.rearRightTyre;
    this.rearLeftTireColor = this.selectedComponent.rearLeftTyre

    this.batteryStatusColor = this.selectedComponent.batteryStatus;
    this.AbsStatusColor = this.selectedComponent.AbsStatus;
    this.invertorColor = this.defaultStatusEnum;
    this.headLightColor = this.defaultStatusEnum;
    
  }

}
