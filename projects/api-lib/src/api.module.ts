import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';

import { AccountResourceService } from './api/accountResource.service';
import { UserResourceService } from './api/userResource.service';
import { StateDefinerResourceService } from './api/stateDefinerResource.service';
import { VehiclePoolResourceService } from './api/vehiclePoolResource.service';
import { VehicleResourceService } from './api/vehicleResource.service';
import { VehicleStateMappingResourceService } from './api/vehicleStateMappingResource.service';
import { AuditResourceService } from './api/auditResource.service';
import { TrackingService } from './api/tracking.service';
import { DtcControllerService } from './api/dtcController.service';
import { ParameterValueControllerService } from './api/parameterValueController.service';
import { VehiclesUpdateDataService } from './api/vehiclesUpdateData.service';
import { TriggerUpdateServiceForVehicleService } from './api/triggerUpdateServiceForVehicle.service';
import { PackageUpdateListServiceForVehicleService } from './api/packageUpdateListServiceForVehicle.service';
import { CurrentStatusOfUpdateForVehicleService } from './api/currentStatusOfUpdateForVehicle.service';
import { CheckPackageUpdateServiceForVehicleService } from './api/checkPackageUpdateServiceForVehicle.service';
import { MaintenanceForecastResourceService } from './api/maintenanceForecastResource.service';
import { VehicleStateControllerService } from './api/vehicleStateController.service';
import { AssetSummaryResourceService } from './api/assetSummaryResource.service';
import { VehicleUpdateResourceService } from './api/vehicleUpdateResource.service';
import { ActivityInfoResourceService } from './api/activityInfoResource.service';
import { TelemetryResourceService } from './api/telemetryResource.service';
import { ResetFaultResourceService } from './api/resetFaultResource.service';
import { TblFaultResourceService } from './api/tblFaultResource.service';
import { ComponentAssetTrendsResourceService } from './api/componentAssetTrendsResource.service';
import { PerformanceResourceService } from './api/performanceResource.service';
import { ServicingResourceService } from './api/servicingResource.service';
import { RulStatisticsResourceService } from './api/rulStatisticsResource.service';
@NgModule({
    imports: [],
    declarations: [],
    exports: [],
    providers: [
        AccountResourceService,
        AuditResourceService,
        UserResourceService,
        StateDefinerResourceService,
        TrackingService,
        VehiclePoolResourceService,
        VehicleResourceService,
        VehicleStateMappingResourceService,
        DtcControllerService,
        VehiclesUpdateDataService,
        TriggerUpdateServiceForVehicleService,
        PackageUpdateListServiceForVehicleService,
        CurrentStatusOfUpdateForVehicleService,
        CheckPackageUpdateServiceForVehicleService,
        ParameterValueControllerService,
        MaintenanceForecastResourceService,
        AssetSummaryResourceService,
        VehicleUpdateResourceService,
        VehicleStateControllerService,
        TelemetryResourceService,
        ActivityInfoResourceService,
        ResetFaultResourceService,
        TblFaultResourceService,
        ComponentAssetTrendsResourceService,
        PerformanceResourceService,
        ServicingResourceService,
        RulStatisticsResourceService]
})
export class ApiModule {
    public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders<ApiModule> {
        return {
            ngModule: ApiModule,
            providers: [{ provide: Configuration, useFactory: configurationFactory }]
        };
    }

    constructor(@Optional() @SkipSelf() parentModule: ApiModule,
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
