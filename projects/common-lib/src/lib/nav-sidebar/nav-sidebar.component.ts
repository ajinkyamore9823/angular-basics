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
    console.log('Is Admin User', this.isAdmin);
    console.log('Logged in user obj is ', this.user);
  });
 }

}
