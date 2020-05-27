import { LocalStorageService, RouterEventsService, CryptoServiceService } from 'common-lib';

import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthState } from 'authentication-lib';
import { AccessControlService } from 'access-control-lib';
import { HttpClient } from '@angular/common/http';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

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
              private matIconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer) {

    this.matIconRegistry.addSvgIcon(
      'resetIcon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('../assets/img/icon/reset-white.svg')
    );

    httpClient.get('assets/data/config.json').subscribe((data) => {
      localStorageService.setItem('config', cryptoService.encryptData(data));
    });
  }


}
