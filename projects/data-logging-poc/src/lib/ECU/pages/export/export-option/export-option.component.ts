import { Component, OnInit } from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { NgFor, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { CommonService } from '../../../services/common.service';
import {
  BASE_PATH,
  BreadcrumbConstants,
} from '../../../constants/breadcrumb-constants';
import { KpitCardComponent } from '../../../common/kpit-card/kpit-card.component';
import { Router } from '@angular/router';
import { option } from '../../../interfaces/export-option-enum';
import { ConfigDataService } from '../../../services/config-data.service';
import { Subscription } from 'rxjs';
import { BreadcrumbEnum } from '../../../interfaces/common-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-export-option',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    LoadingComponent,
    NgIf,
    NgFor,
    TranslateModule,
    KpitCardComponent,
    CommonLibModule
  ],
  templateUrl: './export-option.component.html',
  styleUrls: ['./export-option.component.scss'],
})
export class ExportOptionComponent implements OnInit {
  permission_export: boolean = true;
  constructor(
    private commonService: CommonService,
    public router: Router,
    private dataSharingService: ConfigDataService,
    private toastService: ToastService,
    private permissionValidationService: PermissionValidationService,
  ) {}

  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  assetsIcon: any;
  options: Array<option>;
  loading: any = {
    getDetailsLoading: false,
    updateLoading: false,
    getEvLoading: false,
    getSamplingLoading: false,
  };
  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        const option_data = data?.['export']['export_option']['options'];
        this.options = this.createOptionData(option_data);
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    const allowedPermissions: string[] = [
      PermissionConstants.PERMISSION_EXPORT_DBC,
    ];
    this.permission_export =
      this.permissionValidationService.validatePermission(allowedPermissions);
    this.getConfig();
    this.setBreadCrumbMenu();
  }
  /**
   *
   *   setBreadCrumbMenu() {

   *  */
  setBreadCrumbMenu() {
    this.screenName = BreadcrumbConstants.screenTitles.EXPORT;

    this.breadcrumbMenu = this.commonService?.processBreadcrumbMenu(
      BreadcrumbConstants?.export,
    );
  }
  /**
   *
   * onClickCard
   *  */
  onClickCard(button: option) {
    if (!this.permission_export) {
      // Show error message if user does not have export permission
      this.toastService.showToast(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    }else{
      this.router?.navigate([BASE_PATH + button.path]);
    }
  }

  /**
   *
   * createOptionData
   *  */
  createOptionData(data: Array<option>) {
    return data?.map((item) => ({
      ...item,
      title: this.commonService.translateLabel(item.title),
      subTitle: this.commonService.translateLabel(item.subTitle),
      path: 'export-configuration',
    }));
  }
}
