import { Component } from '@angular/core';
import { AuthState } from 'authentication-lib';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { AccessControlService } from 'access-control-lib';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'BaseProject';

  user: AuthState;

  constructor(private matIconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer, 
              private accessControlService: AccessControlService) {

    this.matIconRegistry.addSvgIcon(
      'resetIcon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('../assets/img/icon/reset-white.svg')
    );
  }

}
