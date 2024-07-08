import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  loggedInUser;
   // Add these properties
   languages = [
    { code: 'en', name: 'English', flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Flag_of_England.svg' },
    { code: 'es', name: 'Spanish', flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Flag_of_Spain_%281938%E2%80%931945%29.svg/1280px-Flag_of_Spain_%281938%E2%80%931945%29.svg.png' },
    // { code: 'fr', name: 'French', flagUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/c3/Flag_of_France.svg/1200px-Flag_of_France.svg.png' },
    // Add more languages and flag URLs as needed
  ];

  selectedLanguage = this.languages[0]; // Default to English

  constructor(
    private localStorageService: LocalStorageService,
    private intercom: IntercomService,
    private translate: TranslateService,
    private route:Router
  ) {
    this.translate.setDefaultLang('en');
    console.log('_______________+++++++++++++',this.translate.getBrowserLang());
    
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
    console.log(language)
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
