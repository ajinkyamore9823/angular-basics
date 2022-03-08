import { Component, OnInit } from '@angular/core';
import { DeviceTypeControllerService, } from 'api-lib';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';

export let multi = [
  {
    name: 'Jan',
    series: [
      {
        name: '2010',
        value: 40,
      },
      {
        name: '2011',
        value: 40,
      },
      {
        name: '2012',
        value: 20,
      },
    ],
  },

  {
    name: 'Feb',
    series: [
      {
        name: '2010',
        value: 40,
      },
      {
        name: '2011',
        value: 60,
      },
      {
        name: '2012',
        value: 80,
      },
    ],
  },

  {
    name: 'Mar',
    series: [
      {
        name: '2010',
        value: 50,
      },
      {
        name: '2011',
        value: 70,
      },
      {
        name: '2012',
        value: 78,
      },
    ],
  },
  {
    name: 'Apr',
    series: [
      {
        name: '2010',
        value: 20,
      },
      {
        name: '2011',
        value: 45,
      },
      {
        name: '2012',
        value: 60,
      },
    ],
  },
   {
    name: 'May',
    series: [
      {
        name: '2010',
        value: 20,
      },
      {
        name: '2011',
        value: 55,
      },
      {
        name: '2012',
        value: 20,
      },
    ],
  },
  {
    name: 'Jun',
    series: [
      {
        name: '2010',
        value: 25,
      },
      {
        name: '2011',
        value: 48,
      },
      {
        name: '2012',
        value: 60,
      },
    ],
  },
  {
    name: 'Jul',
    series: [
      {
        name: '2010',
        value: 21,
      },
      {
        name: '2011',
        value: 12,
      },
      {
        name: '2012',
        value: 57,
      },
    ],
  },  {
    name: 'Aug',
    series: [
      {
        name: '2010',
        value: 10,
      },
      {
        name: '2011',
        value: 33,
      },
      {
        name: '2012',
        value: 15,
      },
    ],
  },
  {
    name: 'Sep',
    series: [
      {
        name: '2010',
        value: 21,
      },
      {
        name: '2011',
        value: 13,
      },
      {
        name: '2012',
        value: 25,
      },
    ],
  },
  {
    name: 'Oct',
    series: [
      {
        name: '2010',
        value: 15,
      },
      {
        name: '2011',
        value: 35,
      },
      {
        name: '2012',
        value: 38,
      },
    ],
  },
  {
    name: 'Nov',
    series: [
      {
        name: '2010',
        value: 35,
      },
      {
        name: '2011',
        value: 5,
      },
      {
        name: '2012',
        value: 7,
      },
    ],
  },
  {
    name: 'Dec',
    series: [
      {
        name: '2010',
        value: 50,
      },
      {
        name: '2011',
        value: 8,
      },
      {
        name: '2012',
        value: 8,
      },
    ],
  },

];

const single = [
  {
    name: 'U',
    value: 15478,
  },
  {
    name: 'K',
    value: 46829
  },
  {
    name: 'L',
    value: 5087
  }
];
@Component({
  selector: 'lib-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})


export class DashboardComponent implements OnInit {

  constructor(
    private deviceTypeController: DeviceTypeControllerService,
    private localStorageService: LocalStorageService,
    private interCom: IntercomService
  ) {  }


  loggedinName: any;
  totalDevice = '';
  deviceTypeOptions: object[] = [];
  hardwareComponentsOptions: object[] = [];
  deviceType: any = false;

  connectionValue = '';
  faultsValue = '';
  operationalValue = '';
  // element for pie graph
  single: any[];
  view: any[] = [1000, 200];
  colorScheme1 = {
    domain: ['#76E9A1', '#F67570', '#FFD38B']
  };

  // element for stacked graph
  multi: any[];
  views: any[] = [450, 200];

  // options
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  animations = true;
  colorScheme2 = {
    domain: ['#6672FB', '#F8B849', '#E1E1E1'],
  };

  isAdmin = false;

  ngOnInit(): void {
    this.interCom.setSelectedModule('dashboard');

    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedinName = JSON.parse(this.localStorageService.getItem('userData'));
      console.log(this.loggedinName);
      if (this.loggedinName) {
        if (this.loggedinName.userRoles && this.loggedinName.userRoles.length > 0) {
          this.isAdmin = this.loggedinName.userRoles.includes('ROLE_ADMIN');
        }
      }
    }
    this.interCom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.HIDE);
    this.totalDevice = '67,394';
    this.deviceTypeController.getDeviceTypesUsingGET(1, 100).subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content;
    });
    // data assigend to pie graph
    Object.assign(this, {
      single
    });
    this.faultsValue = '46,829';
    this.operationalValue = '5,087';
    this.connectionValue = '15,478';
    // data assigend to stacked graph
    Object.assign(this, {
      multi
    });
  }
  afterSelectingDeviceType(label) {
    this.deviceType = label;
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(label.deviceTypeId)
      .subscribe(d => {
        this.hardwareComponentsOptions = d;
      });
  }

  onSelect(event) {

  }


  }
