import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { ConfigDataService } from '../services/config-data.service';
import { HeaderComponent } from '../shared/header/header.component';
import { FooterComponent } from '../shared/footer/footer.component';
import { RestService } from '../services/rest.service';
import { StorageService } from '../services/storage.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { LoadingService } from '../services/loading.service';
import { ToastService, ToastTitle, ToastType } from '../services/toast.service';
import { CommonService } from '../services/common.service';
import { BASE_PATH } from '../constants/breadcrumb-constants';
import { EnvConfig, IndexButtons } from '../interfaces/config-enum';
import { UserSession } from '../interfaces/user-session-enum';
import { PermissionConstants } from '../constants/permission-constants';
import { PermissionValidationService } from '../services/permission-validation.service';
import { AssetUrlPipeStandalone } from '../Pipe/asset-url.pipe';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss'],
  imports: [
    NgFor,
    TranslateModule,
    AssetUrlPipeStandalone,
    CommonLibModule,
    HeaderComponent
],
})
export class IndexComponent implements OnInit, OnDestroy {
  configHomeButtons: Array<IndexButtons>;
  envConfig: EnvConfig;
  permissionViewCanDb: boolean = false;
  permissionViewExport: boolean = false;
  public langChangeSubscription: Subscription;
  private configDataSubscription: Subscription;
  focusedIndex: number = 0;

  constructor(
    public dataSharingService: ConfigDataService,
    public restService: RestService,
    public storageService: StorageService,
    public translateService: TranslateService,
    public loadingService: LoadingService,
    public router: Router,
    private toastService: ToastService,
    private commonService: CommonService,
    private permissionValidationService: PermissionValidationService,
  ) {}

  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        const buttons = data?.['indexButtons'];
        this.envConfig = data?.['ENV_VARS'];
        if (buttons) {
          this.translateData(buttons);
        }
        this.langChangeSubscription =
          this.translateService.onLangChange.subscribe(() => {
            this.translateData(buttons);
          });
      });

    const useSession = this.storageService?.getSession();
    useSession.subscribe((session: UserSession) => {
      if (!session?.accessToken) {
        this.commonService.refreshToken();
      }
    });

    const allowedPermissions_viewCanDb: string[] = [
      PermissionConstants.PERMISSION_VIEW_ALL_CONFIGURATION,
      PermissionConstants.PERMISSION_DELETE_CONFIGURATION,
      PermissionConstants.PERMISSION_CREATE_CONFIGURATION,
      PermissionConstants.PERMISSION_UPDATE_CONFIGURATION,
    ];
    this.permissionViewCanDb =
      this.permissionValidationService.validatePermission(
        allowedPermissions_viewCanDb,
      );

    const allowedPermissions_viewExport: string[] = [
      PermissionConstants.PERMISSION_EXPORT_DBC,
    ];
    this.permissionViewExport =
      this.permissionValidationService.validatePermission(
        allowedPermissions_viewExport,
      );
  }

  /**
   *
   * Navigate data on basis of path
   *
   * */
  onClick(path: string) {
    if (path.includes('config') && this.permissionViewCanDb) {
      this.router.navigate([BASE_PATH + path]);
    } else if (path.includes('export') && this.permissionViewExport) {
      this.router.navigate([BASE_PATH + path]);
    } else {
      this.toastService.showToast(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    }
  }

  /**
   *
   * translateData
   *  */
  translateData(data: Array<IndexButtons>): void {
    this.configHomeButtons = data?.map((item: IndexButtons) => ({
      ...item,
      title: item.button?.concat('.title'),
      subTitle: item.button?.concat('.subTitle'),
    }));
  }

  onBoxKeyDown(event: KeyboardEvent, index: number) {
    const boxes = document.querySelectorAll('.box.borderGray.borderHover');
    if (!boxes.length) return;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        this.focusedIndex = (index + 1) % this.configHomeButtons.length;
        (boxes[this.focusedIndex] as HTMLElement).focus();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.focusedIndex =
          (index - 1 + this.configHomeButtons.length) %
          this.configHomeButtons.length;
        (boxes[this.focusedIndex] as HTMLElement).focus();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.onClick(this.configHomeButtons[index].path);
        break;
      default:
        break;
    }
  }

  /**
   *
   * ngOnDestroy
   *  */
  ngOnDestroy(): void {
    if (this.langChangeSubscription) {
      this.langChangeSubscription.unsubscribe();
    }
  }
}
