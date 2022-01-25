import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';

import { AccountResourceService } from './api/accountResource.service';
import { UserAssetPermissionResourceService } from './api/userAssetPermissionResource.service';
import { UserResourceService } from './api/userResource.service';

import { DeviceControllerService } from './api/deviceController.service';
import { DeviceGroupControllerService } from './api/deviceGroupController.service';
import { DeviceTypeControllerService } from './api/deviceTypeController.service';

import { ContentDataMappingResourceService } from './api/contentDataMappingResource.service';
import { ContentDataResourceService } from './api/contentDataResource.service';
import { ContentDataTagsResourceService } from './api/contentDataTagsResource.service';
import { ContentVersionResourceService } from './api/contentVersionResource.service';
import { DevicePackageResourceService } from './api/devicePackageResource.service';
import { FileUploadRequestResourceService } from './api/fileUploadRequestResource.service';
import { ManifestVersionResourceService } from './api/manifestVersionResource.service';
import { PackageDataResourceService } from './api/packageDataResource.service';
import { PackageDataTagsResourceService } from './api/packageDataTagsResource.service';
import { PackageFileResourceService } from './api/packageFileResource.service';
import { PackageVersionResourceService } from './api/packageVersionResource.service';
import { PackageVersionRuleResourceService } from './api/packageVersionRuleResource.service';
import { TagMasterResourceService } from './api/tagMasterResource.service';
import { VehiclePackageResourceService } from './api/vehiclePackageResource.service';

@NgModule({
  imports:      [],
  declarations: [],
  exports:      [],
  providers: [
    AccountResourceService,
    UserAssetPermissionResourceService,
    UserResourceService,
    DeviceControllerService,
    DeviceGroupControllerService,
    DeviceTypeControllerService,
    ContentDataMappingResourceService,
    ContentDataResourceService,
    ContentDataTagsResourceService,
    ContentVersionResourceService,
    DevicePackageResourceService,
    FileUploadRequestResourceService,
    ManifestVersionResourceService,
    PackageDataResourceService,
    PackageDataTagsResourceService,
    PackageFileResourceService,
    PackageVersionResourceService,
    PackageVersionRuleResourceService,
    TagMasterResourceService,
    VehiclePackageResourceService ]
})
export class ApiModule {
    public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders<ApiModule> {
        return {
            ngModule: ApiModule,
            providers: [ { provide: Configuration, useFactory: configurationFactory } ]
        };
    }

    constructor( @Optional() @SkipSelf() parentModule: ApiModule,
                 @Optional() http: HttpClient) {
        if (parentModule) {
            throw new Error('ApiModule is already loaded. Import in your base AppModule only.');
        }
        if (!http) {
            throw new Error('You need to import the HttpClientModule in your AppModule! \n' +
            'See also https://github.com/angular/angular/issues/20575');
        }
    }
}
