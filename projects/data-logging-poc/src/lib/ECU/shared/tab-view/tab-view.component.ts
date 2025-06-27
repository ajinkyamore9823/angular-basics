import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { ConfigDataService } from '../../services/config-data.service';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { TabEnum } from '../../interfaces/common-enum';

@Component({
  selector: 'app-tab-view',
  standalone: true,
  imports: [NgIf, NgFor, CommonModule, KpitButtonComponent, TranslateModule],
  templateUrl: './tab-view.component.html',
  styleUrls: ['./tab-view.component.scss'],
})
export class TabViewComponent implements OnInit {
  @Input() tabs: TabEnum[] = [];
  selectedTab: TabEnum;
  assetsIcon: any;
  @Input() customClassTab0: string;
  @Input() customClassTab1: string;
  @Input() tab0ContentStyle: string;
  @Input() tab1ContentStyle: string;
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
        this.assetsIcon = data?.['assets_icon'];
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.selectedTab = this.tabs[0];
    this.getConfig();
  }

  /** method to get selected tab*/
  selectTab(tab: any): void {
    this.selectedTab = tab;
  }
}
