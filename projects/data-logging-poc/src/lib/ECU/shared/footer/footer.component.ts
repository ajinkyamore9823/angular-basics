import { Component, OnInit } from '@angular/core';
import { ConfigDataService } from '../../services/config-data.service';
import { NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-footer-ecu',
  standalone: true,
  imports: [NgIf, TranslateModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  envData: any;

  constructor(private dataSharingService: ConfigDataService) {}

  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
  }
  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.envData = data?.ENV_VARS;
      });
  };
}
