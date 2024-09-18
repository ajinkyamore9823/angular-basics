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
   // Add these properties
   languages = [
    { code: 'en', name: 'English', flagUrl: 'assets/img/English.png' },
    { code: 'es', name: 'Spanish', flagUrl: 'assets/img/Spanish.png' },
    { code: 'fr', name: 'French', flagUrl: 'assets/img/French.png' },
    // Add more languages and flag URLs as needed
  ];

  selectedLanguage = this.languages[0]; // Default to English
  apiResponse: any = [];
  constructor(
    private localStorageService: LocalStorageService,
    private intercom: IntercomService,
    private translate: TranslateService,
    private route:Router,
    private unitPreferencesResourceService: UnitPreferencesResourceService
  ) {
    this.translate.setDefaultLang('en');
    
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
    let userSelectedLanguage = this.intercom.getPersist('selectedUserLanguage');
    if (userSelectedLanguage) {
      this.selectedLanguage = userSelectedLanguage;
      this.translate.use(this.selectedLanguage.code);
    } else {
      this.translate.use('en');
    }

  }
  changeLanguage(language) {
    this.selectedLanguage = language;
    this.intercom.setPersist('selectedUserLanguage', language);
    // Implement language change logic here
    this.translate.use(language.code);
    window.location.reload();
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
