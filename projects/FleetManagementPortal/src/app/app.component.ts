import { Component, OnInit } from '@angular/core';
import { AuthState } from 'authentication-lib';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { AccessControlService } from 'access-control-lib';
import { SignalRService } from './signal-r.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'BaseProject';

  user: AuthState;

  constructor(private matIconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer,
              private accessControlService: AccessControlService,
              public signalRService: SignalRService, private http: HttpClient) {

    this.matIconRegistry.addSvgIcon(
      'resetIcon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('../assets/img/icon/reset-white.svg')
    );
  }

  ngOnInit() {
    this.signalRService.startConnection();
    this.signalRService.addTransferChartDataListener();
    this.startHttpRequest();
  }

  private startHttpRequest = () => {
    this.http.get('https://otalab.azurewebsites.net/api/updates')
      .subscribe(res => {
        console.log(res);
      });
  }

}
