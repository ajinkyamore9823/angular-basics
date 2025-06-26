import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { TabViewComponent } from '../../../shared/tab-view/tab-view.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import {
  BASE_PATH,
  BreadcrumbConstants,
} from '../../../constants/breadcrumb-constants';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { ConfigDataService } from '../../../services/config-data.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { DefinitionService } from '../../../services/definition.service';
import { ConfigurationService } from '../../../services/configuration.service';
import { CommonService } from '../../../services/common.service';
import { Subscription } from 'rxjs';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { BreadcrumbEnum } from '../../../interfaces/common-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { AssetUrlPipeStandalone } from '../../../Pipe/asset-url.pipe';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-config-definition',
  standalone: true,
  imports: [
    HeaderComponent,
    BreadcrumbComponent,
    TabViewComponent,
    FooterComponent,
    LoadingComponent,
    NgIf,
    NgFor,
    AssetUrlPipeStandalone,
    CommonLibModule
  ],
  templateUrl: './config-definition.component.html',
  styleUrls: ['./config-definition.component.scss'],
})
export class ConfigDefinitionComponent implements OnInit {
  tabs: Array<any>;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  screenName: string;
  options: Array<any>;
  icons: Array<any>;
  loading = {
    getDetailsLoading: true,
    getDefDetail: false,
  };
  permission_viewNds: boolean = true;
  permission_viewSimpleEvent: boolean = true;
  permission_viewSamplingInstruction: boolean = true;
  isPermission: boolean = true;
  permission_updateNds: boolean = true;
  config: any;
  focusedIndex: number = -1;

  constructor(
    private translateService: TranslateService,
    private definitionService: DefinitionService,
    private route: ActivatedRoute,
    private configDateService: ConfigDataService,
    public router: Router,
    public toastService: ToastService,
    private configService: ConfigurationService,
    private commonService: CommonService,
    private permissionValidationService: PermissionValidationService,
  ) {}

  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription = this.configDateService.sharedData$.subscribe(
      (data) => {
        this.icons = data?.['assets_icon'];
        const options = data?.['defOptionList'];
        this.getDefinitionOptions(options);
      },
    );
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
    this.screenName = BreadcrumbConstants.screenTitles.CONFIG_DEF;
    this.tabs = [
      {
        title: 'configFeatureAuth.CONFIG_DEF',
        index: '0',
      },
    ];
    this.getConfigDetail();
    const allowedPermissions_viewNds: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_NET_SEL,
      PermissionConstants.PERMISSION_UPDATE_NET_SEL,
    ];
    this.permission_viewNds =
      this.permissionValidationService.validatePermission(
        allowedPermissions_viewNds,
      );

    const allowedPermissions_viewSimpleEvent: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_SIMPLE_EVENT,
      PermissionConstants.PERMISSION_UPDATE_SIMPLE_EVENT,
    ];
    this.permission_viewSimpleEvent =
      this.permissionValidationService.validatePermission(
        allowedPermissions_viewSimpleEvent,
      );
    const allowedPermissions_viewSamplingInst: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_SAMPLE_INSTRUCTION,
      PermissionConstants.PERMISSION_UPDATE_SAMPLE_INSTRUCTION,
    ];
    this.permission_viewSamplingInstruction =
      this.permissionValidationService.validatePermission(
        allowedPermissions_viewSamplingInst,
      );
  }

  /**
   *
   * method to get config detail
   *
   * */
  getConfigDetail() {
    this.route?.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id1'])?.subscribe({
        next: (data) => {
          this.loading.getDetailsLoading = false;
          const configDetail = data.data[0];
          this.getConfigDef(configDetail);
        },
        error: (e) => {
          this.loading.getDetailsLoading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   *  method to get config definition detail
   * */
  getConfigDef(detail: ConfigurationEnum) {
    this.route?.params?.subscribe((params: any) => {
      this.definitionService?.getDefinition(params['id2'])?.subscribe({
        next: (data) => {
          this.loading.getDefDetail = false;
          const configDef = data.newEntity;
          this.config = configDef;
          this.setBreadCrumbMenu(detail, configDef);
        },
        error: (e) => {
          this.loading.getDefDetail = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   * method to get config definition option
   * */
  getDefinitionOptions(data: any) {
    this.options = data?.map((t: any) => {
      const newObj = { ...t };
      newObj.title = this.translateService?.instant(newObj.title);
      newObj.subTitle = this.translateService?.instant(newObj.subTitle);
      return newObj;
    });
  }
  /**
   *
   * method to set breadcrumb menu for config definition detail
   * */
  setBreadCrumbMenu(
    configDetail: ConfigurationEnum,
    configDef: DefinitionEnum,
  ) {
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants?.config_definitions,
      configDetail,
      configDef,
    );
  }

  isTimestampExpired(timestamp: number) {
    const currentTime = new Date().getTime();

    if (currentTime > timestamp) {
      return true;
    } else {
      return false;
    }
  }
  /**
   *
   * method to navigate on basis of path
   * */
  onClickMenu(url: string) {
    // Check if URL is 'config-def-detail' or if timestamp is not expired
    // if (
    //   url !== 'config-def-detail' &&
    //   this.isTimestampExpired(this.config?.expiryTimeInEpoch)
    // ) {
    //   return this.toastService.showToast(
    //     ToastTitle.Error,
    //     'toast.msg.defFail',
    //     ToastType.Error,
    //   );
    // }

    // Define permissions for each URL
    const permissions: { [key: string]: boolean } = {
      'sampling-instruction': this.permission_viewSamplingInstruction,
      'config-def-network': this.permission_viewNds,
      'simple-event': this.permission_viewSimpleEvent,
    };

    // Check if permission is required for the URL
    if (url in permissions) {
      if (!permissions[url]) {
        this.isPermission = false;
        this.toastService.showToast(
          ToastTitle.unAuth,
          'You are not authorized to perform this action.',
          ToastType.Error,
        );
      } else {
        this.isPermission = true;
      }
    } else {
      this.isPermission = true;
    }

    // Navigate to the URL if permission is granted
    if (this.isPermission) {
      this.route?.params?.subscribe((params: any) => {
        const path = `${url}/${[params['id1']]}/${[params['id2']]}`;
        this.router.navigate([BASE_PATH + path]);
      });
    }
  }

  onFocus(event: FocusEvent, idx: number) {
    this.focusedIndex = idx;
    const cards = Array.from(document.querySelectorAll('.cardbutton')) as HTMLElement[];
    cards.forEach((card, i) => card.classList.toggle('keyboard-focused', i === idx));
  }

  onMouseEnter(idx: number) {
    this.focusedIndex = idx;
    const cards = Array.from(document.querySelectorAll('.cardbutton')) as HTMLElement[];
    cards.forEach((card, i) => card.classList.toggle('keyboard-focused', i === idx));
    // Optionally focus the element for accessibility
    cards[idx]?.focus();
  }

  onListItemKeydown(event: KeyboardEvent, idx: number) {
    const cards = Array.from(document.querySelectorAll('.cardbutton')) as HTMLElement[];
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIdx = (idx + 1) % cards.length;
      cards[nextIdx]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIdx = (idx - 1 + cards.length) % cards.length;
      cards[prevIdx]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onClickMenu(this.options[idx].path);
    }
  }
}
