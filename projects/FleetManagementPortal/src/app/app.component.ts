import { Component, OnInit } from '@angular/core';
import { AuthState } from 'authentication-lib';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { AccessControlService } from 'access-control-lib';
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'FleetManagementPortal';

  user: AuthState;

  constructor(private matIconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer, private cryptoService: CryptoServiceService,
              private accessControlService: AccessControlService, private http: HttpClient) {

    this.matIconRegistry.addSvgIcon(
      'resetIcon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('../assets/img/icon/reset-white.svg')
    );
  }

  ngOnInit() {
    const temp = this.cryptoService.decryptData(localStorage.getItem('config')).theme;
    console.log('theme', temp);
  }

}
