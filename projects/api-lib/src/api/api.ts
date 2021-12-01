export * from './accountResource.service';
import { AccountResourceService } from './accountResource.service';
export * from './auditResource.service';
import { AuditResourceService } from './auditResource.service';
export * from './userResource.service';
import { UserResourceService } from './userResource.service';
export * from './stateDefinerResource.service';
import { StateDefinerResourceService } from './stateDefinerResource.service';
export * from './vehiclePoolResource.service';
import { VehiclePoolResourceService } from './vehiclePoolResource.service';
export * from './vehicleResource.service';
import { VehicleResourceService } from './vehicleResource.service';
export * from './vehicleStateMappingResource.service';
import { VehicleStateMappingResourceService } from './vehicleStateMappingResource.service';
export * from './tracking.service';
import { TrackingService } from './tracking.service';
export * from './dtcController.service';
import { DtcControllerService } from './dtcController.service';
export * from './parameterValueController.service';
import { ParameterValueControllerService } from './parameterValueController.service';
export * from './vehiclesUpdateData.service';
import { VehiclesUpdateDataService } from './vehiclesUpdateData.service';
export * from './checkPackageUpdateServiceForVehicle.service';
import { CheckPackageUpdateServiceForVehicleService } from './checkPackageUpdateServiceForVehicle.service';
export * from './currentStatusOfUpdateForVehicle.service';
import { CurrentStatusOfUpdateForVehicleService } from './currentStatusOfUpdateForVehicle.service';
export * from './packageUpdateListServiceForVehicle.service';
import { PackageUpdateListServiceForVehicleService } from './packageUpdateListServiceForVehicle.service';
export * from './triggerUpdateServiceForVehicle.service';
import { TriggerUpdateServiceForVehicleService } from './triggerUpdateServiceForVehicle.service';
export * from './triggerUpdateServiceForListOfVehicle.service';
import { TriggerUpdateServiceForListOfVehicleService } from './triggerUpdateServiceForListOfVehicle.service';
export * from './maintenanceForecastResource.service';
import { MaintenanceForecastResourceService } from './maintenanceForecastResource.service';
export * from './vehicleStateController.service';
import { VehicleStateControllerService } from './vehicleStateController.service';
export * from './assetSummaryResource.service';
import { AssetSummaryResourceService } from './assetSummaryResource.service';
export * from './vehicleUpdateResource.service';
import { VehicleUpdateResourceService } from './vehicleUpdateResource.service';
export * from './activityInfoResource.service';
import { ActivityInfoResourceService } from './activityInfoResource.service';
export * from './telemetryResource.service';
import { TelemetryResourceService } from './telemetryResource.service';
export * from './resetFaultResource.service';
import { ResetFaultResourceService } from './resetFaultResource.service';
export * from './tblFaultResource.service';
import { TblFaultResourceService } from './tblFaultResource.service';
export * from './componentAssetTrendsResource.service';
import { ComponentAssetTrendsResourceService } from './componentAssetTrendsResource.service';
export * from './performanceResource.service';
import { PerformanceResourceService } from './performanceResource.service';
export * from './servicingResource.service';
import { ServicingResourceService } from './servicingResource.service';
export * from './rulStatisticsResource.service';
import { RulStatisticsResourceService } from './rulStatisticsResource.service';

export const APIS = [ActivityInfoResourceService,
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
                    CheckPackageUpdateServiceForVehicleService,
                    CurrentStatusOfUpdateForVehicleService,
                    PackageUpdateListServiceForVehicleService,
                    TriggerUpdateServiceForVehicleService,
                    TriggerUpdateServiceForListOfVehicleService,
                    ParameterValueControllerService,
                    VehicleStateControllerService,
                    AssetSummaryResourceService,
                    MaintenanceForecastResourceService,
                    TelemetryResourceService,
                    VehicleUpdateResourceService,
                    ResetFaultResourceService,
                    TblFaultResourceService,
                    ComponentAssetTrendsResourceService,
                    PerformanceResourceService,
                    ServicingResourceService,
                    RulStatisticsResourceService
                    ];
