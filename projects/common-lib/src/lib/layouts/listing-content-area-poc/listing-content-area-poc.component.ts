import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'listing-content-area-poc',
  templateUrl: './listing-content-area.component.html',
  styleUrls: ['./listing-content-area.component.scss']
})
export class ListingContentAreaPocComponent implements OnInit {
  @Input() listOptions;
  @Input() showDropdowns: boolean = false;
  @Input() isVehicleMonitoring: boolean = false;
  @Input() placeholderText: string = 'Search'; 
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
  @Input() isCollapsible: boolean = false;
  sidebarShow: boolean = false;
  @Input() tabOptions;
  @Input() activeTab;
  @Output() tabClicked = new EventEmitter<any>();
  @ViewChild('l1') listingSidebarComponent1: any;
  @ViewChild('l2') listingSidebarComponent2: any;
  @Output() userTypeClicked = new EventEmitter<any>();
  @Output() customerSelected = new EventEmitter<any>();
  @Output() fetchListData = new EventEmitter<any>();
  @Output() fetchVehicleListData = new EventEmitter<any>();
  @Output() selectedSearchCriteria = new EventEmitter<any>();
  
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

  hideSidebar() {
    this.sidebarShow = false;
  }

  afterTabClicked(event) {
    this.tabClicked.emit(event)
  }

  setSearchLabel(event){
    this.listingSidebarComponent1?.setSearchLabel(event)
    this.listingSidebarComponent2?.setSearchLabel(event)
  }

  afterUserTypeSelected(event) {
    this.userTypeClicked.emit(event)
  }

  afterSelectingCustomer(event) {
    this.customerSelected.emit(event)
  }

  pageChangeEvent(event){
    this.fetchListData.emit(event)
  }

  pageVehicleChangeEvent(event){

    this.fetchVehicleListData.emit(event)
  }


  setSelectedSearchCriteria(event){
    this.selectedSearchCriteria.emit(event);
  }

}
