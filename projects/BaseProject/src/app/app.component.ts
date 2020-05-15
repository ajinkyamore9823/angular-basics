import { LocalStorageService, RouterEventsService, CryptoServiceService } from 'common-lib';

import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthState } from 'authentication-lib';
import { AccessControlService } from 'access-control-lib';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'BaseProject';

  user: AuthState;

  constructor(private localStorageService: LocalStorageService /*, private accessControlService: AccessControlService,
              private transalteService: TranslateService,*/,
              private httpClient: HttpClient,
              private cryptoService: CryptoServiceService) {
    // this.transalteService.setDefaultLang('en');
    // this.transalteService.use('en');
    httpClient.get('assets/data/config.json').subscribe((data) => {
      localStorageService.setItem('config', cryptoService.encryptData(data));
    });
  }


}
