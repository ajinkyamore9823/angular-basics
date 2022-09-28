import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-multi-select-table',
  templateUrl: './multi-select-table.component.html',
  styleUrls: ['./multi-select-table.component.scss']
  
})
export class MultiSelectTableComponent implements OnInit {
  
  @Input() public rows = [];
  @Input() public selected = [];
  @Input() public cols = [];

  ColumnMode = ColumnMode;
  SelectionType = SelectionType;


  keyCol={
    serialNo: "DEVICE ID",
    connectionState: "CONNECTION STATE",
    operationalStatus: "OPERATIONAL STATE",
    faultStatus: "FAULT STATE",
    "activeFaults": "FAULT CODES",
    "hierarchy.agencyName" : "AGENCY NAME",
    "hierarchy.operatorName": "OPERATOR NAME"
  }

  constructor() {
    // this.fetch(data => {
    //   this.rows = data;
    //   setTimeout(() => {
    //     this.loadingIndicator = false;
    //   }, 1500);
    // });

    this.cols = ['serialNo','operationalStatus','hierarchy.agencyName','activeFaults']
    // this.rows = [
    //     {
    //       "deviceId": 210576,
    //       "activationDate": "2022-03-17T10:30:35.000+0000",
    //       "createdAt": null,
    //       "createdBy": "admin",
    //       "serialNo": "Device210576",
    //       "title": "Device210576",
    //       "status": "ACTIVE",
    //       "isDeleted": false,
    //       "logicalDeviceId": "assanqnycncs210576",
    //       "customerId": 2,
    //       "deviceTypeId": 12,
    //       "deviceType": "47",
    //       "connectionState": "Connected",
    //       "faultStatus": "Degraded",
    //       "operationalStatus": "In Operation",
    //       "latitude": 49.58524695,
    //       "longitude": 3.44193048,
    //       "activeFaults": [
    //         101,102
    //       ],
    //       "hierarchy": {
    //         "agencyId": 2,
    //         "agencyName": "Cowichan Valley Regional Transit DMS",
    //         "operatorId": 2,
    //         "operatorName": "HandyDART-2",
    //         "facilityId": 2,
    //         "facilityName": "Prince George Depot",
    //         "busId": 1004,
    //         "position": null
    //       }
    //     },
    //     {
    //       "deviceId": 210288,
    //       "activationDate": "2022-01-22T02:33:47.000+0000",
    //       "createdAt": null,
    //       "createdBy": "admin",
    //       "serialNo": "Device210288",
    //       "title": "Device210288",
    //       "status": "ACTIVE",
    //       "isDeleted": false,
    //       "logicalDeviceId": "assanqnycncs210288",
    //       "customerId": 2,
    //       "deviceTypeId": 12,
    //       "deviceType": "47",
    //       "connectionState": "Connected",
    //       "faultStatus": "Degraded",
    //       "operationalStatus": "Not in operation",
    //       "latitude": 48.28458267,
    //       "longitude": 3.63774789,
    //       "activeFaults": [
            
    //       ],
    //       "hierarchy": {
    //         "agencyId": 2,
    //         "agencyName": "Cowichan Valley Regional Transit DMS",
    //         "operatorId": 2,
    //         "operatorName": "HandyDART-2",
    //         "facilityId": 2,
    //         "facilityName": "Prince George Depot",
    //         "busId": 1004,
    //         "position": null
    //       }
    //     },
    //     {
    //       "deviceId": 210389,
    //       "activationDate": "2022-01-18T03:46:12.000+0000",
    //       "createdAt": null,
    //       "createdBy": "admin",
    //       "serialNo": "Device210389",
    //       "title": "Device210389",
    //       "status": "ACTIVE",
    //       "isDeleted": false,
    //       "logicalDeviceId": "assanqnycncs210389",
    //       "customerId": 2,
    //       "deviceTypeId": 12,
    //       "deviceType": "47",
    //       "connectionState": "Offline",
    //       "faultStatus": "Out of Service",
    //       "operationalStatus": "In Operation",
    //       "latitude": 48.12557465,
    //       "longitude": 0.70409882,
    //       "activeFaults": [
            
    //       ],
    //       "hierarchy": {
    //         "agencyId": 2,
    //         "agencyName": "Cowichan Valley Regional Transit DMS",
    //         "operatorId": 2,
    //         "operatorName": "HandyDART-2",
    //         "facilityId": 2,
    //         "facilityName": "Prince George Depot",
    //         "busId": 1004,
    //         "position": null
    //       }
    //     },
    //     {
    //       "deviceId": 210775,
    //       "activationDate": "2022-04-07T19:49:19.000+0000",
    //       "createdAt": null,
    //       "createdBy": "admin",
    //       "serialNo": "Device210775",
    //       "title": "Device210775",
    //       "status": "ACTIVE",
    //       "isDeleted": false,
    //       "logicalDeviceId": "assanqnycncs210775",
    //       "customerId": 2,
    //       "deviceTypeId": 12,
    //       "deviceType": "47",
    //       "connectionState": "Offline",
    //       "faultStatus": "Out of Service",
    //       "operationalStatus": "Not in operation",
    //       "latitude": 49.80095586,
    //       "longitude": 2.66329751,
    //       "activeFaults": [
            
    //       ],
    //       "hierarchy": {
    //         "agencyId": 2,
    //         "agencyName": "Cowichan Valley Regional Transit DMS",
    //         "operatorId": 2,
    //         "operatorName": "HandyDART-2",
    //         "facilityId": 2,
    //         "facilityName": "Prince George Depot",
    //         "busId": 1004,
    //         "position": null
    //       }
    //     }
    // ];
   

    // setTimeout(() => {
      
    //   this.cols.push('connectionState');
    // }, 3000);

    // setTimeout(() => {
      
    //   this.cols.pop();
    // }, 5000);
  }
  ngOnInit(): void {
    // setTimeout(() => {
    //   this.add()
    // }, 1500);
    // throw new Error('Method not implemented.');
  }
  getRowClass = (row) => {    
    return {
    };
  }

  @Output() setSelected = new EventEmitter<any>();

  getCellClass({ row, column, value }): any {
    let colorCodes = {}
    if(row.operationalStatus == "In Operation" && row.faultStatus == "None"){
      colorCodes['ind-green'] = true;
    }
    if(row.operationalStatus == "Not in operation" && row.faultStatus == "None"){
      colorCodes['ind-yellow'] = true;
    }
    if(row.operationalStatus == "In Operation" && row.faultStatus == "Degraded"){
      colorCodes['ind-orange'] = true;
    }
    if(row.operationalStatus == "Not in operation" && row.faultStatus == "Degraded"){
      colorCodes['ind-orange'] = true;
    }
    if(row.operationalStatus == "In Operation" && row.faultStatus == "Out of Service"){
      colorCodes['ind-red'] = true;
    }
    if(row.operationalStatus == "Not in operation" && row.faultStatus == "Out of Service"){
      colorCodes['ind-red'] = true;
    }
    if(row.connectionState == "Offline"){
      colorCodes['ind-grey'] = true;
    }
    return colorCodes;
  }
  fetch(cb) {
    const req = new XMLHttpRequest();
    req.open('GET', `assets/data/company.json`);

    req.onload = () => {
      cb(JSON.parse(req.response));
    };

    req.send();
  }

  onSelect({ selected }) {
    console.log('Select Event', selected, this.selected);
    this.selected = selected;
    this.selected = this.selected.map(el => {
      el["isChecked"] = true;
      return el;
    })
    this.setSelected.next(this.selected)
    this.selected.splice(0, this.selected.length);
    this.selected.push(...selected);
  }

  onActivate(event) {
    console.log('Activate Event', event);
  }

  add() {
    this.selected.push(this.rows[1], this.rows[2]);
  }

  update() {
    this.selected = [this.rows[1], this.rows[3]];
  }

  remove() {
    this.selected = [];
  }

  colorCode(row:any){
    let colorCodes = {}
    if(row.operationalStatus == "In Operation" && row.faultStatus == "None"){
      colorCodes['ind-green'] = true;
    }
    if(row.operationalStatus == "Not in Operation" && row.faultStatus == "None"){
      colorCodes['ind-yellow'] = true;
    }
    if(row.operationalStatus == "In Operation" && row.faultStatus == "Degraded"){
      colorCodes['ind-orange'] = true;
    }
    if(row.operationalStatus == "Not in Operation" && row.faultStatus == "Degraded"){
      colorCodes['ind-orange'] = true;
    }
    if(row.operationalStatus == "In Operation" && row.faultStatus == "Out of Service"){
      colorCodes['ind-red'] = true;
    }
    if(row.operationalStatus == "Not in Operation" && row.faultStatus == "Out of Service"){
      colorCodes['ind-red'] = true;
    }
    if(row.connectionState == "Offline"){
      colorCodes['ind-grey'] = true;
    }
    return colorCodes;
  }

  addn(){
    this.rows[0]['isChecked'] = true;
    this.selected.push(this.rows[0],this.rows[3])
    this.selected = [...this.selected]
  }

  checkVal(val:string){
    if(Array.isArray(val) && val.length>0){
      return val;
    }else{
      return 'None'
    }
  }
}
