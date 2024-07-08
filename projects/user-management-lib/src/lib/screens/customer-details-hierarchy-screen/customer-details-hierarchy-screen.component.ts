import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'lib-customer-details-hierarchy-screen',
  templateUrl: './customer-details-hierarchy-screen.component.html',
  styleUrls: ['./customer-details-hierarchy-screen.component.scss']
})
export class CustomerDetailsHierarchyScreenComponent implements OnInit {
  @Input() public one: any;
  @Input() dataViewOptions: any;
  @Output() public onSelectDevice: EventEmitter<any> = new EventEmitter();
  @Input() afterSortClicked: any;
  @Input() cardKeys: any;
  @Output() public openHierarchy: EventEmitter<any> = new EventEmitter();

  keyColumnMappaing = {

    'serialNo' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SERIAL_NO',
    'agencyName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_NAME',
    'geographicalArea': 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GEOGRAPHICAL_AREA',
    'operatorName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_NAME',
    'operatorTypeStatus' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_TYPE',
    'operatorId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR_ID',
    'facilityName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_NAME',
    'latitude' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LATITUDE',
    'longitude' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LONGITUDE',
    'stationName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_NAME',
    'stationId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_ID',
    'subStationName' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB-STATION_NAME',
    'subStationId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB-STATION_ID',
    'vehicleId' : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_ID',
    'position': "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.POSITION",
    "arrayName" : 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_NAME',
    "devcieType" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.DEVICE_TYPE",
    "facilityId": "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY_ID",
    "customerId" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.CUSTOMER_ID",
    "logicalDeviceId": "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID",
    "arrayPosition" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_POSITION",
    "hostDevice" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.HOST_DEVICE",
    "agencyId" : "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY_ID",
    "arrayId":  "CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ARRAY_ID"
  }
  constructor() { }

  ngOnInit(): void {
    console.log('one-->',this.one);
    console.log(this.afterSortClicked);
    
  }

  onClick(event) {
    console.log(event);
    
  }

  afterSortClickedFun(event) {
    console.log(event);
  }


  getConnectionColor() {
    return this.one.connectionState === 'Connected' ? 'connected-card' : 'offline-card';
  }
  // getStyle() {
  //   if (this.one && this.one.operationalStatus && this.one.faultStatus) {
  //     if (this.one.operationalStatus.toLowerCase() === 'not in operation' && (this.one.faultStatus.toLowerCase() === 'none')) {
  //       return 'solid 5px #FFD600';
  //     }
  //     if (this.one.operationalStatus.toLowerCase() === 'in operation' && (this.one.faultStatus.toLowerCase() === 'none')) {
  //       return 'solid 5px #00B918';
  //     }
  //     // tslint:disable-next-line: max-line-length
  //     if ((this.one.operationalStatus.toLowerCase() === 'in operation' || this.one.operationalStatus.toLowerCase() === 'not in operation') && (this.one.faultStatus.toLowerCase() === 'degraded')) {
  //       return 'solid 5px orange';
  //     }
  //     // tslint:disable-next-line: max-line-length
  //     if ((this.one.operationalStatus.toLowerCase() === 'in operation' || this.one.operationalStatus.toLowerCase() === 'not in operation') && (this.one.faultStatus.toLowerCase() === 'out of service')) {
  //       return 'solid 5px #DF1E16';
  //     }
  //   }
  // }

  checkToShow(paramName) {
    //console.log('paramName',paramName);
    return this.dataViewOptions.includes(paramName)
  }
  onChecked(data) {
    data.isChecked = !data.isChecked;
    this.onSelectDevice.emit(data);
  }

  showHierarchy(event, selectedCard){
    event.preventDefault()
    this.openHierarchy.emit(selectedCard);
  }
  test(e){
    e.preventDefault();
  }
  
}
