import { Component, Input, OnInit } from '@angular/core';
import { ConfigDataService } from '../../services/config-data.service';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { NgIf } from '@angular/common';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [TranslateModule, AssetUrlPipeStandalone, NgIf],
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
})
export class LoadingComponent implements OnInit {
  assetIcon: any;
  loadingConstants: any;
  @Input() spinner: boolean = false;

  constructor(private dataSharingService: ConfigDataService) {}
  private configDataSubscription: Subscription;

  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.loadingConstants = data?.['loadingConstants'];
        this.assetIcon = data?.['assets_icon'];
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
  }
}
