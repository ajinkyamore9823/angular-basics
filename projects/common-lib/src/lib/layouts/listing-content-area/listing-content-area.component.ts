import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'listing-content-area',
  templateUrl: './listing-content-area.component.html',
  styleUrls: ['./listing-content-area.component.scss']
})
export class ListingContentAreaComponent implements OnInit {
  @Input() listOptions;
  @Input() pageTitle;
  @Input() breadcrumb;
  @Input() forDeviceMonitoring;
  @Output() filterClicked = new EventEmitter<any>();
  @Output() mapClicked = new EventEmitter<any>();
  @Output() updatedDevices = new EventEmitter<any>();
  @Input() sortOptionChanged;
  @Input() selectedDevice;
  @Output() viewDevicesClicked = new EventEmitter<any>();
  @Input() isCardSideBar; 
  @Input() SearchTextVin;
  @Output() onGetVehicle: EventEmitter<any> = new EventEmitter<any>();
  @Output() getAllDevices = new EventEmitter<any>();
  
  constructor(private intercom: IntercomService) { }

  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice')
  }

  mapClickedEvent(event) {
    console.log("map event in listing content", event);
    this.mapClicked.emit(event);
  }

  filterClickedEvent(event) {
    console.log("filter event in listing content", event)
    this.filterClicked.emit(event)
  }

  updatedDevicesEvent(event) {
    this.updatedDevices.emit(event)
    console.log("devices event in content", event)
  }

  afterSelectingViewDevices(event) {
    this.viewDevicesClicked.emit(event)
  }

  vehicleChange() {
    this.onGetVehicle.emit();
  }

  emitGetAllDevice(){
    this.getAllDevices.emit();

  }
}
