import { ChangeDetectorRef, Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss']
})
export class NavSidebarComponent implements OnInit {
  @ViewChild('menu') menuElement: ElementRef;
  @ViewChild('nav') navElement: ElementRef;
  changeDetectorRef: ChangeDetectorRef;

  public showMenu = false;
  public mode;
  private user: UserDTO | any;
  public isAdmin: boolean;

  public navItems = [
    {
      mode: 'dashboard',
      tooltip: 'Dashboard',
      link: '/screens/dashboard',
      img: 'assets/img/Dashboard Icon (1).svg',
      onClick: () => { }
    },
    {
      mode: 'user-mgmt',
      tooltip: 'User Management',
      link: '/screens/user-mgmt/user-details/1',
      img: 'assets/img/user-management-Icon.svg',
      onClick: () => { }
    },
    {
      mode: 'role-mgmt',
      tooltip: 'Role Management',
      link: '/screens/role-mgmt/role-privileges',
      img: 'assets/img/roles-management-icon.svg',
      onClick: () => { }
    },
    {
      mode: 'device-mgmt',
      tooltip: 'Device Management',
      link: '',
      img: 'assets/img/device-management-logo.svg',
      onClick: () => {
        this.showMenu = !this.showMenu;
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
      link: '/screens/software-management/packages',
      img: 'assets/img/software-management-logo.svg',
      onClick: () => { }
    },
    {
      mode: 'campaign-mgmt',
      tooltip: 'Campaign Management',
      link: '[]',
      img: 'assets/img/campaign-management-logo.svg',
      onClick: () => { }
    },
    {
      mode: 'customer-mgmt',
      tooltip: 'Customer Management',
      link: '/screens/user-mgmt/customer-details',
      img: 'assets/img/Customer-Management.svg',
      onClick: () => { }
    },
    {
      mode: 'software-mgmt',
      tooltip: 'Software Management',
      link: '/screens/software-management/packages',
      img: 'assets/img/software-management-logo.svg',
      onClick: () => { }
    }
  ];



  constructor(private intercom: IntercomService, private localStorageService: LocalStorageService) {
  }

  ngOnInit(): void {
    document.addEventListener('click', (e) => {
      if (this.menuElement && this.menuElement.nativeElement.contains(e.target)) {
        this.showMenu = false;
      } else {
        if (this.navElement && !this.navElement.nativeElement.contains(e.target)) {
          this.showMenu = false;
        }
      }
    });
    this.intercom.getISub('selectedModule').subscribe(module => {
      this.mode = module;
      if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
        this.user = JSON.parse(this.localStorageService.getItem('userData'));
        if (this.user) {
          if (this.user.userRoles && this.user.userRoles.length > 0) {
            this.isAdmin = this.user.userRoles.includes('ROLE_ADMIN');
          }
        }
      }
    });
  }
}
