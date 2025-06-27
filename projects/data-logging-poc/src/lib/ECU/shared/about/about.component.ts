import { Component, OnInit } from '@angular/core';
import { ConfigDataService } from '../../services/config-data.service';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { ModalService } from '../../services/modal.service';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  imports: [KpitButtonComponent, TranslateModule, AssetUrlPipeStandalone],
})
export class AboutComponent implements OnInit {
  assetIcon: any;
  envData: any;
  constructor(
    private dataSharingService: ConfigDataService,
    public modalService: ModalService,
  ) {}
  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.assetIcon = data?.['assets_icon'];
        this.envData = data?.['ENV_VARS'];
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
  }

  /** method to show close modal*/
  closeModal() {
    this.modalService.toggleHeaderModal();
  }
}
