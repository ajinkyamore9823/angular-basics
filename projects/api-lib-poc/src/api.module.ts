import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { ConfigurationPoc } from './configuration';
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
import { UserNotificationResourceService } from './api/userNotificationResource.service';
import { BatteryRangeControllerService } from './api/batteryRangeController.service';
import { BlobFileResourceService } from './api/blobFileResource.service';
import { ProjectDataResourceService } from './api/projectDataResource.service';
import { ProgramDataResourceService } from './api/programDataResource.service';
import { ConfigCampaignResourceService } from './api/configCampaignResource.service';
import { VehicleTypeResourceService } from './api/vehicleTypeResource.service';
import { ConfigDataResourceService } from './api/configDataResource.service';
import { DeviceTypeConfigControllerService } from './api/deviceTypeConfigController.service';
import { PackageCreationResourceService } from './api/packageCreationResource.service';
import { ConfigVehicleMonitoringResourceService } from './api/configVehicleMonitoringResource.service';
import { StatusUpdateResourceService } from './api/statusUpdateResource.service';
import { UdsDataResourceService } from './api/udsDataResource.service';
import { ConfigVehicleUpdateResourceService } from './api/configVehicleUpdateResource.service';
import { CertificateControllerService } from './api/certificateController.service';
import { GeocodingService } from './api/geocoding.service';
import { DeviceConfigControllerService } from './api/deviceConfigController.service';
import { ScmProductRegistrationControllerService } from './api/scmProductRegistrationController.service';
import { VehicleConfigResourceService } from './api/vehicleConfigResource.service';

import { CertificateManagementResourceService } from './api/certificateManagementResource.service';
import { CompanyLevelResourceService } from './api/companyLevelResource.service';
import { CompanyResourceService } from './api/companyResource.service';
import { RegistrationFormResourceService } from './api/registrationFormResource.service';
import { VehicleRegistrationControlllerService } from './api/vehicleRegistrationControlller.service';
import { UserFeedBackControllerService } from './api/userFeedBackController.service';
import { DeviceSoftwareUpdateControllerService } from './api/deviceSoftwareUpdateController.service';
import { VehicleListControllerService } from './api/vehicleListController.service';
import { CommonUtilityResourceService } from './api/common-utility-resource.service';
import { CustomerApprovalControllerService } from './api/customerApprovalController.service';
import {CompanyMappingResourceService} from './api/companyMappingResource.service'
import { AssetManagementResourceService } from './api/assetManagementResource.service';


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
    UserNotificationResourceService,
    BatteryRangeControllerService,
    BlobFileResourceService,
    ProjectDataResourceService,
    ProgramDataResourceService,
    ConfigCampaignResourceService,
    VehicleTypeResourceService,
    ConfigDataResourceService,
    DeviceTypeConfigControllerService,
    DeviceSoftwareUpdateControllerService,
    PackageCreationResourceService,
    ConfigVehicleMonitoringResourceService,
    StatusUpdateResourceService,
    UdsDataResourceService,
    ConfigVehicleUpdateResourceService,
    CertificateControllerService,
    GeocodingService,
    DeviceConfigControllerService,
    ScmProductRegistrationControllerService,
    VehicleConfigResourceService,
    CertificateManagementResourceService,
    CompanyLevelResourceService, CompanyResourceService, RegistrationFormResourceService,
    VehicleRegistrationControlllerService,
    UserFeedBackControllerService,
    VehicleListControllerService,
    CommonUtilityResourceService,
    CustomerApprovalControllerService,
    CompanyMappingResourceService,
    AssetManagementResourceService
 ]
})
export class ApiModulePoc {
    public static forRoot(configurationFactory: () => ConfigurationPoc): ModuleWithProviders<ApiModulePoc> {
        return {
            ngModule: ApiModulePoc,
            providers: [ { provide: ConfigurationPoc, useFactory: configurationFactory } ]
        };
    }

    constructor( @Optional() @SkipSelf() parentModule: ApiModulePoc,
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
