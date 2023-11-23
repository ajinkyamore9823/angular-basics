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

    'serialNo' : 'Serial No',
    'agencyName' : 'Agency Name',
    'geographicalArea': 'Geographical Area',
    'operatorName' : 'Operator Name',
    'operatorTypeStatus' : 'Operator Type',
    'operatorId' : 'Operator Id',
    'facilityName' : 'Facility Name',
    'latitude' : 'Latitude',
    'longitude' : 'Longitude',
    'stationName' : 'Station Name',
    'stationId' : 'Station Id',
    'subStationName' : 'Sub Station Name',
    'subStationId' : 'Sub Station Id',
    'vehicleId' : 'Vehicle Id',
    'position': "Position",
    "arrayName" : 'Array Name',
    "devcieType" : "Device Type",
    "facilityId": "Facility Id",
    "customerId" : "Customer Id",
    "logicalDeviceId": "Logical Device Id",
    "arrayPosition" : "Array Position",
    "hostDevice" : "Host Device",
    "agencyId" : "Agency Id",
    "arrayId":  "Array Id"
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
