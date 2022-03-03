import { Component, OnInit } from '@angular/core';
import { DeviceTypeControllerService,} from 'api-lib';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';


var single = [
  {
    "name": "U",
    "value": 15478,
  },
  {
    "name": "K",
    "value": 46829
  },
  {
    "name": "L",
    "value": 5087
  }
];
@Component({
  selector: 'lib-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})


export class DashboardComponent implements OnInit {

  constructor( private deviceTypeController: DeviceTypeControllerService,private localStorageService: LocalStorageService,
    private interCom:IntercomService  ) { 
    
  }
  loggedinName:any;
  totalDevice='';
  deviceTypeOptions: object[] = [];
  deviceType: any = false;
  connectionValue='';
  faultsValue='';
  operationalValue='';
  
  hardwareComponentsOptions: object[] = [];
  single: any[];
  view: any[] = [1000, 200];

  // options
  showLegend: boolean = false;
  showLabels: boolean = false;
  outerRadius:number = 2;
  colorScheme1 = {
    domain: ['#76E9A1','#F67570'
    ,'#FFD38B']
  };

  ngOnInit(): void {
 this.interCom.setSelectedModule('dashboard')
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedinName  = JSON.parse(this.localStorageService.getItem('userData'));
      console.log(this.loggedinName)
    }
    this.interCom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE);
    this.totalDevice='67,394'
    this.deviceTypeController.getDeviceTypesUsingGET(1, 100).subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content;
    });
    
    Object.assign(this, { single });
    this.faultsValue='46,829';
    this.operationalValue='5,087';
    this.connectionValue='15,478';
  }
  afterSelectingDeviceType(label) {
    this.deviceType = label;
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(label.deviceTypeId)
      .subscribe(d => {
        this.hardwareComponentsOptions = d;
      });
  }

}
