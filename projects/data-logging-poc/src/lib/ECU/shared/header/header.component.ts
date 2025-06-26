import { Component, OnInit } from '@angular/core';
import { ConfigDataService } from '../../services/config-data.service';
import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { ModalService } from '../../services/modal.service';
import { ModalComponent } from '../modal/modal.component';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { AboutComponent } from '../about/about.component';
import { TranslationService } from '../../services/translation.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { Subscription } from 'rxjs';
import { HelpInfoComponent } from '../help-info/help-info.component';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-header-ecu',
  standalone: true,
  imports: [
    NgIf,
    ModalComponent,
    CommonModule,
    KpitButtonComponent,
    AboutComponent,
    NgFor,
    NgClass,
    AssetUrlPipeStandalone,
    HelpInfoComponent,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  logo: string;
  title: string;
  translation: boolean;
  assetIcon: any;
  modalTitles: any;
  languages: Array<any>;
  selectedLanguage: string = 'en';
  show: boolean;
  path: string;

  constructor(
    private dataSharingService: ConfigDataService,
    public modalService: ModalService,
    private translationService: TranslationService,
    public toastService: ToastService,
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
        const envData = data?.['ENV_VARS'];
        this.assetIcon = data?.['assets_icon'];
        this.logo = envData?.logo;
        this.title = envData?.title;
        this.translation = envData?.translation;
        this.show = envData?.header;
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
    this.path = window.location.pathname;
    this.languages = this.translationService?.languages;
  }

  /** method to show data on change language*/
  onChangeLanguage(language: string) {
    this.translationService.changeLanguage(language);
    this.selectedLanguage = this.translationService.getCurrentLanguage();
  }

  /** method to get selected language label*/
  getSelectedLanguageLabel(): string {
    const selectedLang = this.languages.find(
      (lang) => lang.value === this.selectedLanguage,
    );
    return selectedLang ? selectedLang.label : '';
  }

  /** method to open modal*/
  public openModal(): void {
    this.modalTitles = {
      title: 'About ECU Config Editor',
    };

    this.modalService.toggleHeaderModal();
  }

  /** method for help*/
  help() {
    this.modalService.toggleHelpModal();
  }

  /**
   *
   * notification
   *  */
  notification() {
    this.toastService?.showToast(
      ToastTitle.Warning,
      'toast.msg.wip',
      ToastType.Warning,
    );
  }
}
