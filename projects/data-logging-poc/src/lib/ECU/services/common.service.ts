import { Injectable } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { LoadingService } from './loading.service';
import { ApiConstants } from '../constants/api-constants';
import { RestService } from './rest.service';
import { StorageService } from './storage.service';
import { ConfigurationService } from './configuration.service';
import moment from 'moment';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import {
  UserSession,
  UserSessionResponse,
} from '../interfaces/user-session-enum';
import { BreadcrumbEnum, SelectOption } from '../interfaces/common-enum';
import { ConfigurationEnum } from '../interfaces/configuration-enum';
import { DefinitionEnum } from '../interfaces/definitions-enum';
import { VehicleTypeEnum } from '../interfaces/vehicle-type-enum';
import { ToastService, ToastTitle, ToastType } from './toast.service';
import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../environments/environment';
import { AssetUrlPipeStandalone } from '../Pipe/asset-url.pipe';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  constructor(
    private restService: RestService,
    private storageService: StorageService,
    private configService: ConfigurationService,
    private loadingService: LoadingService,
    private translateService: TranslateService,
    private router: Router,
    private assetUrl: AssetUrlPipeStandalone,
    private toastService: ToastService,
  ) {}

  /**
   *
   * getTransformedUrl
   *  */
  getTransformedUrl(value: string): string {
    return this.assetUrl.transform(value);
  }
  /**
   *
   * reloadPage
   *  */
  reloadPage() {
    // save current route first
    const currentRoute = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentRoute]); // navigate to same route
    });
  }
  /**
   *
   * refreshToken
   *  */
  refreshToken = () => {
    const url = ApiConstants.getCumminsUrl() + ApiConstants.endPoints.refresh;
    let token;
    this.storageService.getSession().subscribe({
      next: (data: UserSession) => {
        token = data.refreshToken;
      },
    });
    const body = {
      refreshToken: token,
    };
    this.restService.doPostBackend(url, body)?.subscribe({
      next: async (res: UserSessionResponse) => {
        this.loadingService.setLoading(false);
        if (res.status === 200) {
          this.storageService.setUserSession(res.body);
          this.reloadPage();
        }
      },
      error: () => {
        this.loadingService.setLoading(false);
        this.navToLogin();
      },
    });
  };

  navToLogin = () => {
    const host = window?.location?.origin;
    const loginPath = '/#/auth/login';
    const redirectUrl = host + loginPath;
    window?.location.replace(redirectUrl);
  };

  navToLogout = () => {
    const host = window?.location?.origin;
    const logoutPath = '/#/auth/logout';
    const redirectUrl = host + logoutPath;
    window?.location.replace(redirectUrl);
  };

  /** method to get vehicle Type*/
  getVehicleType() {
    this.loadingService.setLoading(true);
    const url =
      ApiConstants.getCumminsUrl() + ApiConstants.endPoints.getAllVehicleType;
    this.restService.doGet(url)?.subscribe({
      next: (res: any) => {
        this.loadingService.setLoading(false);
        if (res && res.content) {
          this.configService.saveVehicleTypes(this.createSMNData(res.content));
        }
      },
      error: () => {
        this.loadingService.setLoading(false);
      },
    });
  }

  /** method to create SMN data*/
  createSMNData(smnData: Array<VehicleTypeEnum>): Array<SelectOption> {
    return smnData.map((data: VehicleTypeEnum) => ({
      label: data?.vehicleType,
      value: data,
    }));
  }
  /**
   *
   * formatDate
   *  */
  formatDate(date: Date) {
    const year = date.getFullYear();
    const month = this.padZero(date.getMonth() + 1);
    const day = this.padZero(date.getDate());

    return `${year}${month}${day}`;
  }
  /**
   *
   * padZero
   *  */
  padZero(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }
  /**
   *
   * formatDateToString
   *  */
  formatDateToString(timestamp: number): string {
    const date = moment(timestamp);
    const formattedDate = date.format('ddd, MMM DD, YYYY, HH:mm:ss [GMT]Z');
    return formattedDate.replace(/,/g, '').concat(' (Indian Standard Time)');
  }

  /** validation method for space*/
  spaceOnlyValidator(control: AbstractControl): { [key: string]: any } | null {
    if (control instanceof FormControl) {
      const isSpace = /^\s+$/.test(control.value);
      if (control.value && isSpace) {
        control.setValue('');
        return { isOnlyWhiteSpace: true };
      }
    }
    return null;
  }

  /** validation method for max length*/
  maxLengthValidator(maxLength: number) {
    return (control: AbstractControl) => {
      const value: string = control.value;
      if (value && value.length > maxLength) {
        return { maxLengthExceeded: true };
      }
      return null;
    };
  }

  /** validation method for space*/
  integerNumberValidator(
    control: AbstractControl,
  ): { [key: string]: any } | null {
    if (control instanceof FormControl) {
      if (control.value) {
        // Check if the value contains only digits
        const isInteger = /^\d+$/.test(control.value);

        if (!isInteger) {
          // If the value contains non-digit characters, remove them
          let value = control.value;
          value = Number(value.toString().slice(0, -1));
          const newValue = value;

          // Update the control value if it's changed
          if (newValue !== control.value) {
            control.setValue(newValue);
          }

          return { isInteger: true }; // Return error indicating it's not an integer
        }
      }
    }
    return null;
  }
  //method for  Replace "id" with modelId
  replaceId(url: string, modelId?: string, defModelId?: string): string {
    if (url.includes('id') && modelId !== undefined) {
      url = url.replace('id', modelId);
    } else {
      // If 'id' is not found in the URL, return the original URL
      return url;
    }

    if (url.includes('id1') && defModelId !== undefined) {
      url = url.replace('id1', defModelId);
    }
    return url;
  }
  // Method to translate label
  translateLabel(label: string) {
    // Translate the label
    return this.translateService?.instant(label);
  }

  /** Method to create breadcrumb data and return to component */
  processBreadcrumbMenu(
    breadcrumbMenu: Array<BreadcrumbEnum>,
    configurationDetail?: ConfigurationEnum,
    definitionDetails?: DefinitionEnum,
  ) {
    return breadcrumbMenu.map((item) => {
      let { url, label } = item;
      switch (label) {
        case 'breadcrumb.CONFIG_AUTHORING':
          label = this.translateLabel(label);
          //append appropriate modelId based on the label
          url = this.replaceId(
            url,
            configurationDetail && configurationDetail.modelId,
          );
          break;

        case 'breadcrumb.CONFIG_AUTHORING_FEATURE':
          label = this.translateLabel(label);
          //append appropriate longName based on the label
          label = label.concat(` - ${configurationDetail?.longName}`);
          url = this.replaceId(
            url,
            configurationDetail && configurationDetail.modelId,
          );
          break;

        case 'breadcrumb.CONFIG_DEF':
          label = this.translateLabel(label);
          //append appropriate longName based on the label
          url = this.replaceId(
            url,
            configurationDetail && configurationDetail.modelId,
          );
          break;

        case 'breadcrumb.CONFIG_DEF_EDIT':
          label = this.translateLabel(label);
          //append appropriate longName based on the label
          label = label.concat(` - ${definitionDetails?.longName}`);
          url = this.replaceId(
            url,
            definitionDetails && definitionDetails.parentModelId,
            definitionDetails && definitionDetails.modelId,
          );
          break;

        default: {
          const label1 = label;
          label = label1;
        }
      }

      return { url, label };
    });
  }

  showErrorMessage = (error: HttpErrorResponse, msg?: any) => {
    if (!error?.error?.status && error?.message?.includes('Access Denied')) {
      this.toastService.showToast(
        ToastTitle.Error,
        'error.unAuth',
        ToastType.Error,
      );
    } else if (!error?.error?.status && typeof msg === 'object') {
      this.toastService.showToast(
        ToastTitle.Error,
        msg.msg,
        ToastType.Error,
        msg.value,
      );
    } else if (!error?.error?.status && typeof msg === 'string') {
      this.toastService.showToast(ToastTitle.Error, msg, ToastType.Error);
    } else {
      if (error.status !== 401) {
        this.toastService.showToast(
          ToastTitle.Error,
          'toast.msg.error',
          ToastType.Error,
        );
      }
    }
  };

  textSelection() {
    return environment['textSelection'];
  }
}
