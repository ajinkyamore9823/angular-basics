import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { UnitPreferencesResourceService } from 'api-lib';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  loggedInUser;
  
  constructor(
    private localStorageService: LocalStorageService,
    private intercom: IntercomService,
    private translate: TranslateService,
    private route:Router
  ) {
    this.translate.setDefaultLang('en');
    let userSelectedLanguage = this.intercom.getPersist('selectedUserLanguage');
    if (userSelectedLanguage) {
      this.intercom.publish('selectedUserLanguage', userSelectedLanguage);
      this.translate.use(userSelectedLanguage.code);
    } else {
      this.translate.use('en');
    }
  }

  logout() {
    this.intercom.doLogout = true;
  }

  /*
    // jscpd:ignore-start
*/
  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedInUser = JSON.parse(this.localStorageService.getItem('userData'));
      this.getCustomerProfileLetters(this.loggedInUser.firstName + ' ' + this.loggedInUser.lastName);
    }

  }


  getCustomerProfileLetters(name = ' ') {
    const result = name.split(' ');
    if (result.length === 1) {
      return this.getProfileLetters(name, name);
    }
    return this.getProfileLetters(result[0], result[result.length - 1]);
  }

  getProfileLetters(firstName = ' ', lastName = ' ') {
    return (firstName[0] + lastName[0]).trim().toUpperCase();
  }

/*
    // jscpd:ignore-end
  */
}
