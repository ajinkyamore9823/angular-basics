import { Component, OnInit } from '@angular/core';
import { UserDTO } from 'api-lib';
import { COMPONENT_STATE } from '../../../models/all.enum';
import { IntercomService } from '../../../services/intercom.service';
import { LocalStorageService } from 'common-lib';

@Component({
  selector: 'user-mgmt-lib-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  public mode;
  private user: UserDTO | any;
  public isAdmin: boolean;
  constructor(
    private intercom: IntercomService, private localStorageService: LocalStorageService
  ) { }

  ngOnInit(): void {
    this.intercom.getISub('selectedModule').subscribe(module => {
      this.mode = module;
      if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
        this.user = JSON.parse(this.localStorageService.getItem('userData'));
        if (this.user) {
          if (this.user.userRoles && this.user.userRoles.length > 0) {
            this.isAdmin = this.user.userRoles.includes("ROLE_ADMIN");
          }
        }
      }
      console.log('Is Admin User', this.isAdmin);
      console.log('Logged in user obj is ', this.user);

    })

  }

}
