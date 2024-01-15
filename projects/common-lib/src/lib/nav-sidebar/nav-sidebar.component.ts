import { ChangeDetectorRef, Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss']
})
export class NavSidebarComponent implements OnInit {
  @ViewChild('menu') menuElement: ElementRef;
  @ViewChild('nav') navElement: ElementRef;
  changeDetectorRef: ChangeDetectorRef;

  // public showMenu = false;
  public mode;
  private user: UserDTO | any;
  public isAdmin: boolean;

  public children: any =  [];
  public selectedItem: any = {};

  public inActiveIcons = {
    dashboard: 'assets/img/Dashboard.svg',
    'user-mgmt': 'assets/img/User.svg',
    'role-mgmt': 'assets/img/Role.svg',
    'device-mgmt': 'assets/img/Device.svg',
    'software-mgmt': 'assets/img/Software.svg',
    'binary-mgmt': 'assets/img/software-component.svg',
    'campaign-mgmt': 'assets/img/Configuration.svg',
    'customer-mgmt': 'assets/img/Customer.svg',
    'fleet-mgmt': 'assets/img/Fleet.svg',
    'driver-mgmt': 'assets/img/Fleet.svg',
    'trip-mgmt': 'assets/img/vehiclemonitoring.svg',
  };

  public activeIcons = {
    dashboard: 'assets/img/Dashboard.svg',
    'user-mgmt': 'assets/img/User.svg',
    'role-mgmt': 'assets/img/Role.svg',
    'device-mgmt': 'assets/img/Device.svg',
    'software-mgmt': 'assets/img/Software.svg',
    'binary-mgmt': 'assets/img/software-component.svg',
    'campaign-mgmt': 'assets/img/Configuration.svg',
    'customer-mgmt': 'assets/img/Customer.svg',
    'fleet-mgmt': 'assets/img/Fleet.svg',
    'driver-mgmt': 'assets/img/Fleet.svg',
    'trip-mgmt': 'assets/img/vehiclemonitoring.svg',
  };

  public navItems = [
    {
      mode: 'dashboard',
      tooltip: 'Dashboard',
      link: '',
      img: 'assets/img/Dashboard.svg',
      showMenu: false,
      onClick: () => {},
      children: [
        {
          name: 'Dashboard',
          link: '/screens/dashboard'
        }
        ]
    },
    {
      mode: 'user-mgmt',
      tooltip: 'User Management',
      link: '',
      img: 'assets/img/User.svg',
      showMenu: false,
      onClick: () => { },
      children: [
        {
          name: 'User Management',
          link: '/screens/user-mgmt/user-details'
        }
        ]
    },
    {
      mode: 'role-mgmt',
      tooltip: 'Role Management',
      link: '',
      img: 'assets/img/Role.svg',
      showMenu: false,
      onClick: () => { },
      children: [
        {
          name: 'Role Management',
          link: '/screens/role-mgmt/role-privileges'
        }
        ]
    },
    {
      mode: 'device-mgmt',
      tooltip: 'Device Management',
      link: '',
      img: 'assets/img/Device.svg',
      showMenu: false,
      onClick: () => {
        // showMenu = !showMenu;
      },
      children: [{
        name: 'Device Type Management',
        link: '/screens/device-mgmt/device-type'
      },
      {
        name: 'Device Group Management',
        link: '/screens/device-mgmt/view-device-group'
      },
      {
        name: 'Device Monitoring',
        link: '/screens/device-mgmt/view-device-monitoring'
      },
      ]
    },
    {
      mode: 'software-mgmt',
      tooltip: 'Software Management',
      link: '',
      img: 'assets/img/Software.svg',
      showMenu: false,
      onClick: () => { },
      children :[
      //   {
      //   name: 'Software Management',
      //   link: '/screens/software-management/packages'
      // },
      {
        name: 'Software Campaign Management',
        link: '/screens/campaign-management/software-list'
      },
      // {
      //   name: 'Software Package Management',
      //   link: '/screens/software-packagenew/packages'
      // },
      // {
      //   name: 'My Packages',
      //   link: '/screens/my-package/packages'
      // },
      {
        name: 'Package Management',
        link: '/screens/package-management/packages'
      },
      
      ]
    },
    {
      mode: 'binary-mgmt',
      tooltip: 'Binary Management',
      link: '',
      img: 'assets/img/software-component.svg',
      showMenu: false,
      onClick: () => { },
      children :[
       
      {
        name : 'Binary File Upload',
        link: '/screens/binary-upload/packages'
      },
      {
        name : 'Package Version Management',
        link: '/screens/software-version/packages'
      },
      ]
    },
   
    {
      mode: 'campaign-mgmt',
      tooltip: 'Configuration Tables Management',
      link: '',
      img: 'assets/img/Configuration.svg',
      showMenu: false,
      onClick: () => {  },
      children: [
      {
        name: 'Configuration Tables Management',
        link: '/screens/campaign-management/config-table-view'
      },
      {
        name: 'Configuration Tables Campaign Management',
        link: '/screens/campaign-management/list'
      },
      ]
    },
    {
      mode: 'customer-mgmt',
      tooltip: 'Customer Management',
      link: '',
      img: 'assets/img/Customer.svg',
      showMenu: false,
      onClick: () => { },
      children: [
        {
          name: 'Customer Management',
          link: '/screens/user-mgmt/customer-details'
        }
        ]
    },
    {
      mode: 'fleet-mgmt',
      tooltip: 'Fleet Management',
      link: '',
      img: 'assets/img/Fleet.svg',
      showMenu: false,
      onClick: () => { },
      children: [
        {
          name: 'Fleet Management',
          link: '/screens/fleet-mgmt/fleet-overview'
        },
        {
          name: 'Driver Management',
          link: '/screens/driver-mgmt/driver-details'
        },
        // {
        //   name: 'Vechicle Details',
        //   link: '/screens/fleet-mgmt/fleet-details'
        // }
      ]
    },
    {
      mode: 'trip-mgmt',
      tooltip: 'Trip Management',
      link: '',
      img: 'assets/img/vehiclemonitoring.svg',
      showMenu: false,
      onClick: () => { },
      children: [
        // {
        //   name: 'Trip Management',
        //   link: '/screens/trip-mgmt/trip-overview'
        // },
        // {
        //   name: 'Track - TBD',
        //   link: '/screens/trip-mgmt/trip-mgmt'
        // },
        {
          name: 'Vehicle Monitoring',
          link: '/screens/trip-mgmt/vehicle-monitoring'
        },
        {
          name: 'Vehicle Geofence',
          link: '/screens/trip-mgmt/vehicle-geofence'
        },
        {
          name: 'EV Battery Range Prediction',
          link: '/screens/trip-mgmt/battery-range-prediction'
          
        },
        {
          name: 'Fleet Insights - Battery',
          link: '/screens/trip-mgmt/fleet-insights',
        },
        {
          name: 'Vehicle Insights - Battery',
          link: '/screens/trip-mgmt/vehicle-insights',
        },
        {
          name: 'Data Management - EV Range',
          link: '/screens/trip-mgmt/data-sets-list/EV_RANGE_PREDICTION',
        },
        {
          name: 'Data Management - Li-ion',
          link: '/screens/trip-mgmt/data-sets-list/LI_ION_BATTERY',
        },
        {
          name: 'Model Training - Li-ion',
          link: '/screens/trip-mgmt/train-model-battery',
        }
      ]
    },
  ];

  constructor(
    private intercom: IntercomService,
    private localStorageService: LocalStorageService,
    public router: Router,
  ) { }

  ngOnInit(): void {
    document.addEventListener('click', (e) => {
      // e.stopPropagation();
      // console.log('event menu,nav ', e, this.menuElement, this.navElement);
      if (this.menuElement && this.menuElement.nativeElement.contains(e.target)) {
        this.navItems.forEach(e => e.showMenu = false);
        //console.log('event target matched', e);
      } else {
        //console.log('event target not matched');
        if (this.navElement && !this.navElement.nativeElement.contains(e.target)) {
          // this.showMenu = false;
          //console.log('nav element but target not matched true');
          this.navItems.forEach(e => e.showMenu = false);
        } else {
          if (document.querySelector('#dashboard').contains(e.target as any)) {
            this.navItems[0].showMenu = !this.navItems[0].showMenu;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[3].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#user-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = !this.navItems[1].showMenu;;
            this.navItems[2].showMenu = false;
            this.navItems[3].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#role-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = !this.navItems[2].showMenu;;
            this.navItems[3].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          //  console.log('nav element but target matched', e.target);
          if (document.querySelector('#campaign-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[3].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[5].showMenu = !this.navItems[5].showMenu;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#device-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[3].showMenu = !this.navItems[3].showMenu;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#software-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[4].showMenu = !this.navItems[4].showMenu;
            this.navItems[3].showMenu = false;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#customer-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[3].showMenu = false;
            this.navItems[6].showMenu = !this.navItems[4].showMenu;
            this.navItems[7].showMenu = false;
          }
          if (document.querySelector('#fleet-mgmt').contains(e.target as any)) {
            this.navItems[0].showMenu = false;
            this.navItems[1].showMenu = false;
            this.navItems[2].showMenu = false;
            this.navItems[3].showMenu = false;
            this.navItems[4].showMenu = false;
            this.navItems[5].showMenu = false;
            this.navItems[6].showMenu = false;
            this.navItems[7].showMenu = !this.navItems[7].showMenu;;
          }
          this.navItems.forEach(e => e.showMenu = false);
        }
      }
    });
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.user = JSON.parse(this.localStorageService.getItem('userData'));
      if (this.user) {
        if (this.user.userRoles && this.user.userRoles.length > 0) {
          this.isAdmin = this.user.userRoles.includes('ROLE_ADMIN');
        }
      }
    }
    this.intercom.getISub('selectedModule').subscribe(module => {
      this.mode = module;
      this.navItems.forEach(d => d.img = this.inActiveIcons[d.mode]);
      this.navItems[this.navItems.findIndex(d => d.mode === module)].img = this.activeIcons[module];
    });
  }

  hasAuthority(authorityName: string): boolean {
    // console.log('Checking authority:', authorityName);
    // console.log('User Authorities:', this.user.authorities);

    const hasAuth = this.user.authorities.includes(authorityName);
    console.log('Has Authority:', hasAuth);
    return hasAuth;
  }
  public setChildern(item: any) {
    this.children = [...item.children];
    this.selectedItem = item;
  }

  routeToURL(path: string) {
    this.router.navigate([path]);
  }
  showMenu(node: string) {
    this.navItems.forEach(item => {
      if (item.mode === node) {
        if (item.mode === 'software-mgmt') {
          item.children.forEach(child => {
            if (child.name === 'Software Package Management') {
              if (!this.hasAuthority('packages:approve-package')) {
                // Remove the entire child from the children array
                item.children = item.children.filter(c => c !== child);
              } else {
                // Enable the link
                child.link = '/screens/software-packagenew/packages';
              }
            }
          });
        }
        // For the selected menu item, show the menu
        item.showMenu = true;
      } else {
        // For other menu items, hide the menu
        item.showMenu = false;
      }
    });
  }


  checkLocalStorage(item) {
    this.intercom.setPersist('selectedDevice', undefined);
    this.intercom.setPersist('selectionCustomer', undefined)
  }
}
