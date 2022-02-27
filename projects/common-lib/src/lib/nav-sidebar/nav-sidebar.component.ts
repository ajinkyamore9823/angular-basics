import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss']
})
export class NavSidebarComponent implements OnInit {
 public mode;
 private user: UserDTO | any;
 public isAdmin: boolean;

 public navItems = [
   { mode: 'user-mgmt', tooltip: 'User Management', link: '/screens/user-mgmt/user-details/1', img: 'assets/img/user-management-Icon.svg' },
   { mode: 'role-mgmt', tooltip: 'Role Management', link: '/screens/role-mgmt/new-role', img: 'assets/img/roles-management-icon.svg' },
   { mode: 'device-mgmt', tooltip: 'Device Management', link: 'screens/device-mgmt/device-type', img: 'assets/img/device-management-logo.svg' },
   { mode: 'software-mgmt', tooltip: 'Software Management', link: '/screens/device-mgmt/view-device-monitoring', img: 'assets/img/software-management-logo.svg' },
   { mode: 'campaign-mgmt', tooltip: 'Campaign Management', link: '/screens/user-mgmt/user-details/1', img: 'assets/img/campaign-management-logo.svg' },
   { mode: 'customer-mgmt', tooltip: 'Customer Management', link: '/screens/user-mgmt/customer-details', img: 'assets/img/Customer-Management.svg' }
 ];

 constructor(private intercom: IntercomService, private localStorageService: LocalStorageService) {}

 ngOnInit(): void {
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
