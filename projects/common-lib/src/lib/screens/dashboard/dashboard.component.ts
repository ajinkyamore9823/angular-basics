import { Component, OnDestroy, OnInit } from '@angular/core';
import { CampaignDataResourceService, DeviceControllerService, DeviceTypeControllerService, } from 'api-lib';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import * as moment_ from 'moment';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

const moment = moment_;

export let multi = [
  {
    name: 'Jan',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },

  {
    name: 'Feb',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },

  {
    name: 'Mar',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Apr',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'May',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Jun',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Jul',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  }, {
    name: 'Aug',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Sep',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Oct',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Nov',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },
  {
    name: 'Dec',
    series: [
      {
        name: 'Software',
        value: 0,
      },
      {
        name: 'Configuration',
        value: 0,
      },
      {
        name: 'Completed',
        value: 0,
      },
    ],
  },

];

const single1 = [
  {
    name: ' ',
    value: 0,
  },
];
const single2 = [
  {
    name: ' ',
    value: 0,
  },
];
const single3 = [
  {
    name: ' ',
    value: 0,
  },
];


@Component({
  selector: 'lib-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {

  calYears = []

  activeYear = {
    year: 2023
  };

  constructor(
    private deviceTypeController: DeviceTypeControllerService,
    private deviceController: DeviceControllerService,
    private localStorageService: LocalStorageService,
    private router: Router,
    private campaignDataResourceService: CampaignDataResourceService,
    private interCom: IntercomService
  ) { }

  loggedinName: any;
  totalDevice = '';
  deviceTypeOptions: object[] = [];
  hardwareComponentsOptions: object[] = [];
  deviceType: any = false;
  selectedCustomer;

  // element for pie graph 1
  single1: any[];
  view: any[] = [200, 200];
  colorScheme1 = {
    domain: ['#76E9A1']
  };
  designatedTotal = 0;
  Connlabel = 'Connected';

  // element for pie graph 2
  single2: any[];

  colorScheme2 = {
    domain: ['#F67570']
  };

  Faultlabel = 'Faulty';

  // element for pie graph 3
  single3: any[];
  colorScheme3 = {
    domain: ['#FFD38B']
  };

  Opelabel = 'In Operation';
  // element for stacked graph
  multi: any[];
  views: any[] = [450, 210];

  // options
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  animations = true;
  colorScheme = {
    domain: ['#6672FB', '#F8B849', '#E1E1E1'],
  };

  isAdmin = false;
  activeDeviceType;
  showMenu = false;
  showC = false;
  selectedDate = moment();
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  showCalender() {
    this.showC = !this.showC;
  }

  afterDateSelected(date) {
    this.selectedDate = date;
  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.interCom.setSelectedModule('dashboard');
    for (let i = 2000; i <= this.activeYear.year; i++) {
      this.calYears.push({ year: i });
    }
    this.calYears = this.calYears.reverse();
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) { } {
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
    this.selectedCustomerSubscription = this.interCom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
      if (this.selectedCustomerId) {
        this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 100).subscribe((resp: any) => {
          this.deviceTypeOptions = resp.content;
          let devicetype = this.localStorageService.getItem('dashboardDeviceType')
          if (devicetype !== null) {
            devicetype = JSON.parse(devicetype)['deviceType'];
            this.afterSelectingDeviceType(devicetype);
            this.activeDeviceType = this.deviceTypeOptions[this.deviceTypeOptions.findIndex(d => d['deviceType'] == devicetype)];
          }

          if (this.activeDeviceType === null || this.activeDeviceType === undefined) {
            this.activeDeviceType = this.activeDeviceType = this.deviceTypeOptions[0];
          }
          this.interCom.setPersist('dashboardDeviceType', this.activeDeviceType);
          console.log('active device selected', this.activeDeviceType);
        });
      }
    });
    // data assigend to pie graph
    Object.assign(this, { single1 });
    Object.assign(this, { single2 });
    Object.assign(this, { single3 });
    // data assigend to stacked graph
    Object.assign(this, { multi });

    this.interCom.getISub('customerChangeEvent').subscribe((data) => {
      console.log('Customer change event data', data);
      // hard-coded as per Omkar's req
      let params;
      if (!data) {
        params = {
          customerId: data.customerId,
          deviceTypeId: this.activeDeviceType?.deviceTypeId
        };
      } else {
        params = {
          customerId: data.customerId,
          deviceTypeId: this.activeDeviceType?.deviceTypeId
        };
      }

      console.log('Parameter being passed in ngoninit', params);
      this.deviceController.getGraphSummaryForDevicesUsingPOST(params).subscribe(resp => {
        console.log(resp);
        this.single1[0].value = resp.connectedDevices;
        this.single2[0].value = resp.faultyDevices;
        this.single3[0].value = resp.operationalDevices;
        this.designatedTotal = resp.deviceCount;

        this.single1 = [...this.single1];
        this.single2 = [...this.single2];
        this.single3 = [...this.single3];
        console.log('Connection status', this.single1);
        console.log('Connection status', this.single2);
        console.log('Connection status', this.single3);
        console.log('designatedTotal ', this.designatedTotal);
      });

      // Fetching campaign graph data
      // Current year is used to fetch the data as there is no UI screen as per new requirement
      let currentYear: number = new Date().getFullYear();
      this.activeYear.year = currentYear;
      this.campaignDataResourceService.getCampaignSummaryGraphUsingGET(currentYear).subscribe(resp => {
        this.processCampaignGraphResponse(resp);
      });
    });

  }

  afterSelectYear(event: any) {
    this.campaignDataResourceService.getCampaignSummaryGraphUsingGET(event.year).subscribe(resp => {
      this.processCampaignGraphResponse(resp);
    });
  }

  /*
    // jscpd:ignore-start
  */
  processCampaignGraphResponse(data) {
    if (data && (Object.keys(data).length > 0)) {
      const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      let resp = new Array<Object>();
      monthName.forEach((val, index) => {
        let swObj = data['software'].find(o => o.month === (index + 1));
        let configObj = data['config'].find(o => o.month === (index + 1));
        let completedCntObj = data['completedCampaignCount'].find(o => o.month === (index + 1));
        const obj =
        {
          name: val,
          series: [
            {
              name: 'Software',
              value: swObj ? swObj['count'] : 0,
            },
            {
              name: 'Configuration',
              value: configObj ? configObj['count'] : 0,
            },
            {
              name: 'Completed',
              value: completedCntObj ? completedCntObj['count'] : 0,
            },
          ],
        }
        resp.push(obj);
      });
      this.multi = [...resp];
    }
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  afterSelectingDeviceType(label) {
    this.deviceType = label;
    this.selectedCustomer = this.interCom.getPersist('selectedCustomer');
    this.interCom.setPersist('dashboardDeviceType', this.deviceType);
    console.log('selected customer', this.selectedCustomer, this.deviceType);
    const params = {
      customerId: this.selectedCustomer.customerId,
      deviceTypeId: this.deviceType.deviceTypeId
    };
    console.log('Parameter being passed in device type selection', params);

    this.deviceController.getGraphSummaryForDevicesUsingPOST(params).subscribe(resp => {
      console.log(resp);
      this.single1[0].value = resp.connectedDevices;
      this.single2[0].value = resp.faultyDevices;
      this.single3[0].value = resp.operationalDevices;
      this.designatedTotal = resp.deviceCount;
      this.single1 = [...this.single1];
      this.single2 = [...this.single2];
      this.single3 = [...this.single3];
      console.log('Connection status', this.single1);
      console.log('Connection status', this.single2);
      console.log('Connection status', this.single3);
      console.log('designatedTotal ', this.designatedTotal);

    });
  }
  /*
    // jscpd:ignore-end
  */

  onSelect(event) {

  }

  /*
    // jscpd:ignore-start
  */
  afterSelectingCustomerAccounts(customer) {
    console.log('Customer selected from dropdown');
    this.deviceType = this.interCom.getPersist('dashboardDeviceType');
    this.selectedCustomer = customer;
    this.interCom.setPersist('selectedCustomer', this.selectedCustomer);
    console.log('selected customer, device type', this.selectedCustomer, this.deviceType);
    const params = {
      customerId: this.selectedCustomer.customerId,
      deviceTypeId: this.deviceType.deviceTypeId
    };
    console.log('Parameter being passed in customer selection', params);

    this.deviceController.getGraphSummaryForDevicesUsingPOST(params).subscribe(resp => {
      console.log(resp);
      this.single1[0].value = resp.connectedDevices;
      this.single2[0].value = resp.faultyDevices;
      this.single3[0].value = resp.operationalDevices;
      this.designatedTotal = resp.deviceCount;
      this.single1 = [...this.single1];
      this.single2 = [...this.single2];
      this.single3 = [...this.single3];
      console.log('Connection status', this.single1);
      console.log('Connection status', this.single2);
      console.log('Connection status', this.single3);
      console.log('designatedTotal ', this.designatedTotal);

    });
  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  onClickConnectionStatus() {
    this.selectedCustomer = this.interCom.getPersist('selectedCustomer');
    this.deviceType = this.interCom.getPersist('dashboardDeviceType');
    let customerId = this.selectedCustomer.customerId;
    let deviceTypeId = this.deviceType.deviceTypeId;
    let url = 'screens/device-mgmt/view-device-monitoring?custId=' + customerId + '&deviceTypeId=' + deviceTypeId + '&type=connection_state&deviceStatus=Connected';
    this.router.navigateByUrl(url);
    console.log('Connection status clicked', deviceTypeId, customerId);
  }

  onClickFaultStatus() {
    this.selectedCustomer = this.interCom.getPersist('selectedCustomer');
    this.deviceType = this.interCom.getPersist('dashboardDeviceType');
    let customerId = this.selectedCustomer.customerId;
    let deviceTypeId = this.deviceType.deviceTypeId;
    let url = 'screens/device-mgmt/view-device-monitoring?custId=' + customerId + '&deviceTypeId=' + deviceTypeId + '&type=fault_status&deviceStatus=None';
    this.router.navigateByUrl(url);
    console.log('Fault status clicked', deviceTypeId, customerId);
  }

  onClickOperationalStatus() {
    this.selectedCustomer = this.interCom.getPersist('selectedCustomer');
    this.deviceType = this.interCom.getPersist('dashboardDeviceType');
    let customerId = this.selectedCustomer.customerId;
    let deviceTypeId = this.deviceType.deviceTypeId;
    let url = 'screens/device-mgmt/view-device-monitoring?custId=' + customerId + '&deviceTypeId=' + deviceTypeId + '&type=operational_status&deviceStatus=In+Operation';
    this.router.navigateByUrl(url);
    console.log('Operational status clicked', deviceTypeId, customerId);
  }
  /*
    // jscpd:ignore-end
  */

}
