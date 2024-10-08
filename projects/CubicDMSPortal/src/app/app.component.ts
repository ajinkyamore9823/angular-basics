import { LocalStorageService, CryptoServiceService, IntercomService } from 'common-lib';

import { Component } from '@angular/core';
import { AuthState } from 'authentication-lib';
import { HttpClient } from '@angular/common/http';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'BaseProject';

  user: AuthState;

  constructor(private localStorageService: LocalStorageService, private httpClient: HttpClient,
    private cryptoService: CryptoServiceService,
    private matIconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer,
    private translate: TranslateService, private intercom: IntercomService) {

    this.matIconRegistry.addSvgIcon(
      'resetIcon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('../assets/img/icon/reset.svg')
    );

  }

  ngOnInit() {
    const temp = this.cryptoService.decryptData(localStorage.getItem('config')).theme;
    console.log('theme', temp);
    this.intercom.getISub('selectedUserLanguage').subscribe(userSelectedLanguage => {
      if (userSelectedLanguage) {
        this.translate.use(userSelectedLanguage.code);
      } else {
        this.translate.use('en');
      }
    });
  }

}
