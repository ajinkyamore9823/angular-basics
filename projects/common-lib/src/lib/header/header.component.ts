import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';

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
  ) { }

  logout() {
    this.intercom.doLogout = true;
  }

  /*
    // jscpd:ignore-start
*/
  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedInUser  = JSON.parse(this.localStorageService.getItem('userData'));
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
