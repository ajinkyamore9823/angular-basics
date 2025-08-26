import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';

import { AccountResourceService } from './api/accountResource.service';
import { UserAssetPermissionResourceService } from './api/userAssetPermissionResource.service';
import { UserResourceService } from './api/userResource.service';

import { DeviceControllerService } from './api/deviceController.service';
import { DeviceGroupControllerService } from './api/deviceGroupController.service';
import { DeviceTypeControllerService } from './api/deviceTypeController.service';
import { HubConnStringControllerService } from './api/hubConnStringController.service';
import { ReferenceDataFilesControllerService } from './api/referenceDataFilesController.service';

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

import { ResetFaultResourceService } from './api/resetFaultResource.service';
import { TblActionMasterResourceService } from './api/tblActionMasterResource.service';
import { TblActionResourceService } from './api/tblActionResource.service';
import { TblActionStatusHistoryResourceService } from './api/tblActionStatusHistoryResource.service';
import { TblFaultMasterResourceService } from './api/tblFaultMasterResource.service';
import { TblFaultResourceService } from './api/tblFaultResource.service';
import { TblParamCustomThresholdResourceService } from './api/tblParamCustomThresholdResource.service';
import { TblParameterMasterResourceService } from './api/tblParameterMasterResource.service';
import { TblParameterResourceService } from './api/tblParameterResource.service';
import { TblStatusMasterResourceService } from './api/tblStatusMasterResource.service';

import { CommandExecutionResourceService } from './api/commandExecutionResource.service';
import { CommandResourceService } from './api/commandResource.service';
import { DeviceResourcesService } from './api/deviceResources.service';

import { CampaignResourceService } from './api/campaignResource.service';
import { DeviceResourceService } from './api/deviceResource.service';
import { DeviceUpdateResourceService } from './api/deviceUpdateResource.service';
import { UpdateResourceService } from './api/updateResource.service';

import { CampaignDataResourceService } from './api/campaignDataResource.service';
import { CampaignRequestResourceService } from './api/campaignRequestResource.service';
import { FaultControllerService } from './api/faultController.service';
import { ProtocolResourceService } from './api/protocolResource.service';
import { OtaTypeResourceService } from './api/otaTypeResource.service';
import { BinaryFileDetailsResourceService } from './api/binaryFileDetailsResource.service';
import { SoftwareVersionResourceService } from './api/softwareVersionResource.service';
import { BatchDetailResourceService } from './api/batchDetailResource.service';
import { PauseCampaignRequestResourceService } from './api/pauseCampaignRequestResource.service';
import { DriverScoreControllerService } from './api/driverScoreController.service';
import { VehicleResourceService } from './api/vehicleResource.service';
import { TrackVehicleControllerService } from './api/trackVehicleController.service';
import { TrackDeviceControllerService } from './api/trackDeviceController.service';
import { GeofenceConfigControllerService } from './api/geofenceConfigController.service';
import { TblViolationDetailsResourceService } from './api/tblViolationDetailsResource.service';
import { TblViolationDetailsControllerService } from './api/tblViolationDetailsController.service';
import { TblScheduleControllerService } from './api/tblScheduleController.service';
import { TblViolationReportControllerService } from './api/tblViolationReportController.service';
import { GeofenceAssetMappingControllerService } from './api/geofenceAssetMappingController.service';
import { GeofenceUserMappingControllerService } from './api/geofenceUserMappingController.service';
import { GeofenceReportGeneratorControllerService } from './api/geofenceReportGeneratorController.service';
import { TripSessionControllerService } from './api/tripSessionController.service';
import { KdmServerResourceService } from './api/kdmServerResource.service';
import { BatteryRangeControllerService } from './api/batteryRangeController.service';
import { BlobFileResourceService } from './api/blobFileResource.service';
import { ProjectDataResourceService } from './api/projectDataResource.service';
import { ProgramDataResourceService } from './api/programDataResource.service';
import { PlanTripControllerService } from './api/planTripController.service';
import { FilterVehiclesResourceService } from './api/filterVehiclesResource.service';
import { DtcMasterControllerService } from './api/dtcMasterController.service';
import { FleetResourceService } from './api/fleetResource.service';
import { CertificateControllerService } from './api/certificateController.service';
import { UnitPreferencesResourceService } from './api/unitPreferencesResource.service';
import { UsageBehaviourResourceService } from './api/usageBehaviourResource.service';
import { PathAnalysisResourceService } from './api/pathAnalysisResource.service';
import { NearRealTimeDeviceLogsResourceService } from'./api/nearRealTimeDeviceLogsResource.service';
import { DigitalTwinResourceService } from './api/digitalTwinResource.service';
import { DieselModelControllerService } from './api/dieselModelController.service';
import { GasolineModelControllerService } from './api/gasolineModelController.service';
import { LithiumBatteryControllerService } from './api/lithiumBatteryController.service';
import { TripManagementResourceService } from './api/tripManagementResource.service';
import { VehicleCampaignResourceService } from './api/vehicleCampaignResource.service';
import { TblVehicleLocationResourceService } from './api/tblVehicleLocationResource.service';
import { VehicleConditionResourceService } from './api/vehicleConditionResource.service';
import { Trace2FixControllerService } from './api/trace2FixController.service';


/*
    // jscpd:ignore-start
  */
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
	HubConnStringControllerService,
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
    VehiclePackageResourceService,
	ResetFaultResourceService,
    TblActionMasterResourceService,
    TblActionResourceService,
    TblActionStatusHistoryResourceService,
    TblFaultMasterResourceService,
    TblFaultResourceService,
    TblParamCustomThresholdResourceService,
    TblParameterMasterResourceService,
    TblParameterResourceService,
    TblStatusMasterResourceService,
	CommandExecutionResourceService,
    CommandResourceService,
    DeviceResourcesService,
	CampaignResourceService,
    DeviceResourceService,
    DeviceUpdateResourceService,
    UpdateResourceService,
    CampaignDataResourceService,
    CampaignRequestResourceService,
    FaultControllerService,
    ReferenceDataFilesControllerService,
    ProtocolResourceService,
    OtaTypeResourceService,
    BinaryFileDetailsResourceService,
    SoftwareVersionResourceService,
    BatchDetailResourceService,
    PauseCampaignRequestResourceService,
    DriverScoreControllerService,
    VehicleResourceService,
    TrackVehicleControllerService,
    TrackDeviceControllerService,
    GeofenceConfigControllerService,
    TblViolationDetailsResourceService,
    TblViolationDetailsControllerService,
    TblScheduleControllerService,
    TblViolationReportControllerService,
    GeofenceAssetMappingControllerService,
    GeofenceUserMappingControllerService,
    GeofenceReportGeneratorControllerService,
    TripSessionControllerService,
    KdmServerResourceService,
    BatteryRangeControllerService,
    BlobFileResourceService,
    ProjectDataResourceService,
    ProgramDataResourceService,
    PlanTripControllerService,
    FilterVehiclesResourceService,
    DtcMasterControllerService,
    FleetResourceService,
    CertificateControllerService,
    UnitPreferencesResourceService,
    UsageBehaviourResourceService,
    PathAnalysisResourceService,
    NearRealTimeDeviceLogsResourceService,
    DigitalTwinResourceService,
    DieselModelControllerService,
    GasolineModelControllerService,
    LithiumBatteryControllerService,
    TripManagementResourceService,
    VehicleCampaignResourceService,
    TblVehicleLocationResourceService,
    VehicleConditionResourceService,
    Trace2FixControllerService
 ]
})
/*
    // jscpd:ignore-end
  */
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
