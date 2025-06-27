import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../shared/header/header.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { NgFor, NgIf } from '@angular/common';
import { KpitButtonComponent } from '../../../common/kpit-button/kpit-button.component';
import { TranslateModule } from '@ngx-translate/core';
import { CommonService } from '../../../services/common.service';
import { BreadcrumbConstants } from '../../../constants/breadcrumb-constants';
import { KpitInputComponent } from '../../../common/kpit-input/kpit-input.component';
import { ConfigDataService } from '../../../services/config-data.service';
import { ApiConstants } from '../../../constants/api-constants';
import { RestService } from '../../../services/rest.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../../services/toast.service';
import { Subscription } from 'rxjs';
import { ConfigurationEnum } from '../../../interfaces/configuration-enum';
import { DefinitionEnum } from '../../../interfaces/definitions-enum';
import { ExportEnum } from '../../../interfaces/export-configuration.enum';
import { BreadcrumbEnum } from '../../../interfaces/common-enum';
import { PermissionConstants } from '../../../constants/permission-constants';
import { PermissionValidationService } from '../../../services/permission-validation.service';
import { CommonLibModule } from 'common-lib';

@Component({
  selector: 'app-export-configuration',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    LoadingComponent,
    NgFor,
    NgIf,
    KpitButtonComponent,
    TranslateModule,
    KpitInputComponent,
    CommonLibModule
  ],
  templateUrl: './export-configuration.component.html',
  styleUrls: ['./export-configuration.component.scss'],
})
export class ExportConfigurationComponent implements OnInit {
  constructor(
    private commonService: CommonService,
    private dataSharingService: ConfigDataService,
    private permissionValidationService: PermissionValidationService,
    private restService: RestService,
    private toastService: ToastService,
  ) {}

  screenName: string;
  breadcrumbMenu: Array<BreadcrumbEnum>;
  assetsIcon: any;
  configurations: Array<ConfigurationEnum> = [];
  definitions: Array<DefinitionEnum> = [];
  allDefinitions: Array<DefinitionEnum> = [];
  allConfigurations: Array<ConfigurationEnum> = [];
  totalElements: number = 0;
  focusedConfigIndex: number = 0;
  focusedDefIndex: number = 0;
  loading: any = {
    getLoading: true,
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
        this.assetsIcon = data?.['assets_icon'];
      });
  };
  pageNumber: number = 0;
  pageSize: number = 20;
  currentPage: number = 0;
  totalPages: number = 0;
  configId: string;
  permission_export: boolean = true;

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
    this.getConfigurations();
  }
  /**
   *
   * setBreadCrumbMenu
   *  */
  setBreadCrumbMenu() {
    this.screenName = BreadcrumbConstants.screenTitles.EXPORT_CONFIG;
    this.breadcrumbMenu = this.commonService?.processBreadcrumbMenu(
      BreadcrumbConstants?.export_configuration,
    );
  }
  /**
   *
   * onSearchConfiguration
   *  */
  onSearchConfiguration(value: string) {
    const filteredData = this.searchData(value, this.allConfigurations) as any;
    if (filteredData.length > 0) {
      this.configurations = filteredData;
    } else {
      this.configurations = this.allConfigurations;
    }
  }
  /**
   *
   * onSearchDefinition
   *  */
  onSearchDefinition(value: string) {
    const filteredData = this.searchData(value, this.allDefinitions) as any;
    if (filteredData.length > 0) {
      this.definitions = filteredData;
    } else {
      this.definitions = this.allDefinitions;
    }
  }
  /**
   *
   * searchData
   *  */
  private searchData(
    value: string,
    data: Array<ConfigurationEnum | DefinitionEnum>,
  ): Array<ConfigurationEnum | DefinitionEnum> {
    const inputValue = value?.trim();
    if (inputValue.length === 0) {
      return data;
    }

    const searchTerm = inputValue?.toLowerCase();
    const filtered = data?.filter((item) =>
      item.longName?.toLowerCase()?.includes(searchTerm),
    );

    filtered.sort((a, b) => {
      const aTitle = a.longName.toLowerCase();
      const bTitle = b.longName.toLowerCase();
      // Priority 1: title starts with searchTerm
      const aTitleStarts = aTitle.startsWith(searchTerm) ? 0 : 1;
      const bTitleStarts = bTitle.startsWith(searchTerm) ? 0 : 1;
      if (aTitleStarts !== bTitleStarts) return aTitleStarts - bTitleStarts;
      // Priority 2: alphabetical by title
      return a.longName.localeCompare(b.longName, undefined, {
        sensitivity: 'base',
      });
    });

    return filtered;
  }
  /**
   *
   * getDefinitionToExport
   *  */
  getDefinitionToExport = () => {
    // Create a Map to store the result
    const resultMap = new Map();

    // Create a Set of selected modelIds from the configuration array
    const selectedConfigurations = new Set(
      this.configurations
        ?.filter((config) => config.selected)
        ?.map((config) => config.modelId),
    );

    // Loop through the definition array and populate the resultMap
    this.definitions.forEach((def) => {
      if (def.selected && selectedConfigurations?.has(def.parentModelId)) {
        if (!resultMap?.has(def.parentModelId)) {
          resultMap?.set(def.parentModelId, []);
        }
        resultMap?.get(def.parentModelId)?.push(def.modelId);
      }
    });

    // Convert the resultMap to an object
    const result = Object?.fromEntries(resultMap);

    return result;
  };
  /**
   *
   * onExport
   *  */
  onExport() {
    const data = this.getDefinitionToExport();

    if (Object?.entries(data)?.length > 0) {
      this.onPostExport(data);
    } else {
      this.showToast(
        ToastTitle.Warning,
        'toast.msg.selectCanDb',
        ToastType.Warning,
      );
    }
  }
  /**
   *
   * onPostExport
   *  */

  onPostExport = (data: ExportEnum) => {
    const requestBody = {
      exportObjects: [
        {
          configIdAndConfigDefsToExport: {
            ...data,
          },
        },
      ],
      dataStatus: '',
      exportPageName: '',
      exportType: '',
      zipExport: true,
    };
    this.loading.getLoading = true;

    const url = ApiConstants.getBaseUrl() + ApiConstants.endPoints.export;
    this.restService?.doPost(url, requestBody)?.subscribe({
      next: (response) => {
        this.loading.getLoading = false;
        if (response.status) {
          this.showToast(
            ToastTitle.Success,
            'toast.msg.export_success',
            ToastType.Success,
          );
        }
      },
      error: (e) => {
        this.loading.getLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  };

  sortDataByDate(data: any) {
    return data.sort((a: any, b: any) => {
      const dateA = a.adminInformation
        ? new Date(
            a.adminInformation.modifiedDate ?? a.adminInformation.createdDate,
          ).getTime()
        : 0;
      const dateB = b.adminInformation
        ? new Date(
            b.adminInformation.modifiedDate ?? b.adminInformation.createdDate,
          ).getTime()
        : 0;
      return dateB - dateA;
    });
  }

  /**
   *
   * getConfigurations
   *  */
  getConfigurations() {
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.configuration +
      `?page=${this.currentPage}&size=40`;
    this.restService?.doGet(url)?.subscribe({
      next: (res) => {
        if (res.status) {
          this.totalPages = Math.ceil(res?.newEntity?.totalElements / 40);
          const data = this.createConfigData(res?.newEntity?.content);

          const combined = [...this.configurations, ...data];

          const sortedData = this.sortDataByDate(combined);
          this.allConfigurations = sortedData;
          this.configurations = sortedData;
          if (this.currentPage < this.totalPages - 1) {
            this.currentPage++;
            this.getConfigurations();
          } else {
            this.loading.getLoading = false;
          }
        }
      },
      error: (e) => {
        this.loading.getLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  }

  /**
   *
   * getDefinitions
   *  */
  getDefinitions(id: string) {
    this.loading.getLoading = true;
    const url =
      ApiConstants.getBaseUrl() +
      ApiConstants.endPoints.definition +
      `?parentModelId=${id}&page=${this.pageNumber}&size=${this.pageSize}`;
    this.restService?.doGet(url)?.subscribe({
      next: (res) => {
        this.loading.getLoading = false;
        if (res.status && res?.newEntity?.content?.length > 0) {
          const data = this.createDefData(res?.newEntity?.content);
          this.totalElements = res?.newEntity?.totalElements;
          const definitions = [...this.definitions, ...data];
          this.definitions = definitions;
          this.allDefinitions = definitions;
          this.pageNumber++;
        } else if (res.status && res?.newEntity?.content?.length == 0) {
          this.showToast(
            ToastTitle.Error,
            'export.toast.notFound',
            ToastType.Error,
          );
        }
      },
      error: (e) => {
        this.loading.getLoading = false;
        this.commonService.showErrorMessage(e);
      },
    });
  }
  /**
   *
   * createDefData
   *  */

  createDefData = (data: Array<DefinitionEnum>) => {
    return data?.map((item) => ({ ...item, selected: true }));
  };
  /**
   *
   * createConfigData
   *  */
  createConfigData = (data: Array<ConfigurationEnum>) => {
    return data?.map((item) => ({ ...item, selected: false }));
  };
  /**
   *
   * setSelectedFalse
   *  */

  setSelectedFalse = (data: Array<any>, id: string, field: any) => {
    return data?.map((item) => {
      if (item[field] !== id) {
        item.selected = false;
      }
    });
  };
  /**
   *
   * removeElementsByModalId
   *  */
  removeElementsByModalId(modalId: string) {
    this.definitions = this.definitions?.filter(
      (element) => element.parentModelId !== modalId,
    );
  }
  /**
   *
   * onSelectConfiguration
   *  */

  onSelectConfiguration = (
    event: Event,
    config: ConfigurationEnum,
    i: number,
  ) => {
    const checkValue = (event.target as HTMLInputElement)?.checked;
    this.configurations[i]['selected'] = checkValue;

    if (checkValue) {
      this.pageNumber = 0;
      this.getDefinitions(config?.modelId ?? '');
      this.configId = config.modelId ?? '';
      this.definitions = [];
      this.setSelectedFalse(
        this.configurations,
        config?.modelId ?? '',
        'modelId',
      );
    } else {
      this.removeElementsByModalId(config?.modelId ?? '');
    }
  };
  /**
   *
   * onSelectDefinition
   *  */
  onSelectDefinition = (event: Event, i: number) => {
    const checkValue = (event.target as HTMLInputElement)?.checked;
    this.definitions[i]['selected'] = checkValue;

    // if (checkValue) {
    // }
    this.changeConfigSelection(this.definitions[i]['parentModelId']);
  };
  /**
   *
   * changeConfigSelection
   *  */
  changeConfigSelection = (parentModelId: string) => {
    const hasSelectedDefinition = this.definitions?.some(
      (d) => d.parentModelId === parentModelId && d.selected,
    );

    if (!hasSelectedDefinition) {
      this.definitions = [];
    }
    // Update the corresponding configuration's selected state
    this.configurations = this.configurations?.map((config) => {
      if (config.modelId === parentModelId) {
        return { ...config, selected: hasSelectedDefinition };
      }
      return config;
    });
  };
  /**
   *
   * showToast
   *  */
  showToast(title: ToastTitle, msg: string, type: ToastType) {
    this.toastService.showToast(title, msg, type);
  }

  onConfigKeyDown(event: KeyboardEvent, index: number) {
    const items = document.querySelectorAll(
      '.row-block:first-child ul.checkbox li',
    );
    if (!items.length) return;

    // Always sync focusedConfigIndex with the actual focused element
    this.focusedConfigIndex = index;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusedConfigIndex = (index + 1) % this.configurations.length;
        (items[this.focusedConfigIndex] as HTMLElement)?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusedConfigIndex =
          (index - 1 + this.configurations.length) % this.configurations.length;
        (items[this.focusedConfigIndex] as HTMLElement)?.focus();
        break;
      case 'ArrowRight': {
        event.preventDefault();
        // Move focus to definitions list, sync index if needed
        const defItems = document.querySelectorAll(
          '.row-block:last-child ul.checkbox li',
        );
        if (defItems.length) {
          // If last focusedDefIndex is out of bounds, reset to 0
          if (this.focusedDefIndex >= defItems.length) this.focusedDefIndex = 0;
          (defItems[this.focusedDefIndex] as HTMLElement)?.focus();
        }
        break;
      }
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (this.permission_export) {
          const fakeEvent = { target: { checked: true } } as any;
          this.onSelectConfiguration(
            fakeEvent,
            this.configurations[index],
            index,
          );
        }
        break;
      default:
        break;
    }
  }

  onDefKeyDown(event: KeyboardEvent, index: number) {
    const items = document.querySelectorAll(
      '.row-block:last-child ul.checkbox li',
    );
    if (!items.length) return;

    // Always sync focusedDefIndex with the actual focused element
    this.focusedDefIndex = index;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusedDefIndex = (index + 1) % this.definitions.length;
        (items[this.focusedDefIndex] as HTMLElement)?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusedDefIndex =
          (index - 1 + this.definitions.length) % this.definitions.length;
        (items[this.focusedDefIndex] as HTMLElement)?.focus();
        break;
      case 'ArrowLeft': {
        event.preventDefault();
        // Move focus to configuration list, sync index if needed
        const configItems = document.querySelectorAll(
          '.row-block:first-child ul.checkbox li',
        );
        if (configItems.length) {
          // If last focusedConfigIndex is out of bounds, reset to 0
          if (this.focusedConfigIndex >= configItems.length)
            this.focusedConfigIndex = 0;
          (configItems[this.focusedConfigIndex] as HTMLElement)?.focus();
        }
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const fakeEvent = {
          target: { checked: !this.definitions[index].selected },
        } as any;
        this.onSelectDefinition(fakeEvent, index);
        break;
      }
      default:
        break;
    }
  }
}
