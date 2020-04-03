import { LocalStorageService, RouterEventsService } from 'common-lib';

import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthState } from 'authentication-lib';
import { AccessControlService } from 'access-control-lib';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'BaseProject';

  user: AuthState;

  constructor(private localStorageService: LocalStorageService /*, private accessControlService: AccessControlService,
              private transalteService: TranslateService,*/) {
    // this.transalteService.setDefaultLang('en');
    // this.transalteService.use('en');
    this.localStorageService.setItem('portalName', 'Fleet');
    //this.localStorageService.setItem('policySet', 'true');

  }


}
