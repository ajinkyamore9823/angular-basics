import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { KpitCardComponent } from '../../common/kpit-card/kpit-card.component';
import { ConfigDataService } from '../../services/config-data.service';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { LoadingComponent } from '../../shared/loading/loading.component';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import {
  BASE_PATH,
  BreadcrumbConstants,
} from '../../constants/breadcrumb-constants';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { ConfigurationService } from '../../services/configuration.service';
import { Subscription } from 'rxjs';
import { CommonService } from '../../services/common.service';
import { ConfigurationEnum } from '../../interfaces/configuration-enum';
import { BreadcrumbEnum } from '../../interfaces/common-enum';
import { PermissionConstants } from '../../constants/permission-constants';
import { PermissionValidationService } from '../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-config-authoring',
  standalone: true,
  templateUrl: './config-authoring.component.html',
  styleUrls: ['./config-authoring.component.scss'],
  imports: [
    HeaderComponent,
    CommonModule,
    KpitCardComponent,
    FooterComponent,
    LoadingComponent,
    NgIf,
    NgFor,
    BreadcrumbComponent,
    CommonLibModule
  ],
})
export class ConfigAuthoringComponent implements OnInit {
  loading: boolean = true;
  configIcon: any;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  screenName: string;
  configButtons: Array<any>;
  configuration: ConfigurationEnum;
  permissionView: boolean = false;
  private subscription: Subscription;

  constructor(
    private dataSharingService: ConfigDataService,
    public router: Router,
    private toastService: ToastService,
    private configService: ConfigurationService,
    private route: ActivatedRoute,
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
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.configIcon = data?.['assets_icon'];
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
    this.configService.getConfig().subscribe((data) => {
      this.configuration = data;
    });
    this.getConfigDef();

    this.screenName =
      BreadcrumbConstants?.screenTitles?.CONFIG_AUTHORING_FEATURE;

    const allowedPermissions_def: string[] = [
      PermissionConstants.PERMISSION_CREATE_CONFIG,
      PermissionConstants.PERMISSION_UPDATE_CONFIG,
      PermissionConstants.PERMISSION_DELETE_CONFIG,
      PermissionConstants.PERMISSION_VIEW_ALL_CONFIG,
    ];
    this.permissionView = this.permissionValidationService.validatePermission(
      allowedPermissions_def,
    );
  }

  /**
   *
   * method to get Config definition detailS
   * */
  getConfigDef() {
    this.route?.params?.subscribe((params) => {
      this.configService?.getConfigDef(params['id'])?.subscribe({
        next: (data) => {
          if (data.status) {
            this.loading = false;
            const configDef = data.data[0];
            this.configuration = configDef;
            this.setBreadCrumbMenu(configDef);
            this.setConfigButtons(configDef);
          }
        },
        error: (e) => {
          this.loading = false;
          this.commonService.showErrorMessage(e);
        },
      });
    });
  }

  /**
   *
   * method to set setConfigButtons
   * */

  setConfigButtons(configDef: ConfigurationEnum) {
    this.configButtons = [
      {
        icon: this.configIcon?.defDetails,
        title: 'configFeatureAuth.CONFIG_DETAIL',
        subTitle: 'configFeatureAuth.CONFIG_DETAIL_SUBTEXT',
        route: '/config-feature/' + configDef.modelId,
      },
      {
        icon: this.configIcon?.configWhite,
        title: 'configFeatureAuth.CONFIG_DEF',
        subTitle: 'configFeatureAuth.CONFIG_DEF_SUBTEXT',
        route: '/config-def/' + configDef.modelId,
      },
    ];
  }
  /**
   *
   * method to set breadcrumb menu
   * */
  setBreadCrumbMenu(configDef: ConfigurationEnum) {
    this.breadcrumbMenu = this.commonService.processBreadcrumbMenu(
      BreadcrumbConstants?.config_feature,
      configDef,
    );
  }

  /**
   *
   *  method to navigate on basis of path
   *  */
  onClickCard(path: string) {
    if (path.includes('/config-def/')) {
      if (this.permissionView) {
        this.navigateToNext(path);
      } else {
        this.toastService.showToast(
          ToastTitle.unAuth,
          'unAuth.msg',
          ToastType.Error,
        );
      }
    } else {
      this.navigateToNext(path);
    }
  }

  navigateToNext(path: string) {
    this.router.navigate([BASE_PATH + path], {
      state: { data: this.configuration },
    });
  }
}
