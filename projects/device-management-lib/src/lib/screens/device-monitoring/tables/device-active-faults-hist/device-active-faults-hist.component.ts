import { Component, OnInit } from '@angular/core';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import { FaultControllerService  } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { FaultResolutionPopupComponent } from './../../../../components/fault-resolution-popup/fault-resolution-popup.component';
import { DtcMasterControllerService } from 'api-lib';

@Component({
  selector: 'lib-device-active-faults-hist',
  templateUrl: './device-active-faults-hist.component.html',
  styleUrls: ['./device-active-faults-hist.component.scss']
})
export class DeviceActiveFaultsHistComponent implements OnInit {

  displayedColumns: string[] = ['reportedOn', 'description', 'reasonCode', 'hardwareId', 'actionCol'];
  // ELEMENT_DATA = [
  //   {
  //     'dateTime': '2022-04-13T16:57',
  //     'eventCode': 101,
  //     'data': 'Voltage Dropout',
  //     'reasonCode': 12,
  //     'hardwareId': 1858185,
  //     'hardwarePosition': 1
  //   }
  // ];
  dataSource: any = [];
  content;
  selectedDevice;
  isDesc: boolean = false;

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private faultControllerService: FaultControllerService,
    private dialog: MatDialog,
    private dtcMasterControllerService:DtcMasterControllerService
  ) { }

  /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    // this.httpClient.post(EVENT_HIST_URL, { deviceId: this.selectedDevice.serialNo }).subscribe(
    this.faultControllerService.getAllFaultsUsingGET(this.selectedDevice.deviceId).subscribe(
      (data: any) => {
        this.content = data.content;
        console.log('Content received for events', this.content);
        this.dataSource = new MatTableDataSource<any>(this.content);
      },
      (err) => {
        console.log('EERS: ', err);
      });
  }

  afterPageSelected(page) {
    console.log(page);
  }
   /*
    // jscpd:ignore-end
  */

    /*
    // jscpd:ignore-start
  */
  sort(property){
    this.isDesc = !this.isDesc; //change the direction      
    // this.column = property;      
    let direction = this.isDesc ? 1 : -1;      
    if(property == 'reportedOn'){      
    this.content.sort((a,b) => {      
    let aDate = new Date(a['reportedOn']).toISOString();      
    let bDate = new Date(b['reportedOn']).toISOString();      
    if(direction === -1){      
    return bDate.localeCompare(aDate);      
    }else{      
    return aDate.localeCompare(bDate);      
    }      
    });      
    }else{      
    this.content.sort(function (a, b) {
          if (a[property] < b[property]) {      
    return -1 * direction;      
    }      
    else if (a[property] > b[property]) {      
    return 1 * direction;      
    }      
    else {      
    return 0;      
    }      
    });      
    }      
    // console.log("sort",this.dataSource)      
    this.dataSource =  new MatTableDataSource<any>(this.content)  
        
    }
    /*
    // jscpd:ignore-end
  */

    getActiveFaults(deviceId){
      this.faultControllerService.getAllFaultsUsingGET(deviceId).subscribe(
        (data: any) => {
          this.content = data.content;
          console.log('Content received for events', this.content);
          this.dataSource = new MatTableDataSource<any>(this.content);
        },
        (err) => {
          // console.log('EERS: ', err);
        });
    }

  onViewClick(element) {
    console.log(element);
    this.dtcMasterControllerService.getResolutionDetailsByResonCodeUsingGET(element.reasonCode).subscribe(res => {
      const dialogRef = this.dialog.open(FaultResolutionPopupComponent, {
        data: res.content
      });
    })

  }

}
