import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-account-settings',
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss']
})
export class AccountSettingsComponent implements OnInit {

  unitsTabEnum = 'ROLE_MANAGEMENT.ACCOUNT_SETTINGS.ACCOUNT_SETTINGS';
  mainContentOptions = {
    tabs: [this.unitsTabEnum]
  };
  activeSlide = this.unitsTabEnum;


  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  navigateToEditAccount() {
    this.router.navigate(['/screens/role-mgmt/user-settings']);
  }

}
