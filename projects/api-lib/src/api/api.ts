export * from './deviceController.service';
import { DeviceControllerService } from './deviceController.service';
export * from './deviceGroupController.service';
import { DeviceGroupControllerService } from './deviceGroupController.service';
export * from './deviceTypeController.service';
import { DeviceTypeControllerService } from './deviceTypeController.service';
export * from './hubConnStringController.service';
export * from './accountResource.service';
import { AccountResourceService } from './accountResource.service';
export * from './userAssetPermissionResource.service';
import { UserAssetPermissionResourceService } from './userAssetPermissionResource.service';
export * from './userResource.service';
import { UserResourceService } from './userResource.service';
export * from './contentDataMappingResource.service';
import { ContentDataMappingResourceService } from './contentDataMappingResource.service';
export * from './contentDataResource.service';
import { ContentDataResourceService } from './contentDataResource.service';
export * from './contentDataTagsResource.service';
import { ContentDataTagsResourceService } from './contentDataTagsResource.service';
export * from './contentVersionResource.service';
import { ContentVersionResourceService } from './contentVersionResource.service';
export * from './devicePackageResource.service';
import { DevicePackageResourceService } from './devicePackageResource.service';
export * from './fileUploadRequestResource.service';
import { FileUploadRequestResourceService } from './fileUploadRequestResource.service';
export * from './manifestVersionResource.service';
import { ManifestVersionResourceService } from './manifestVersionResource.service';
export * from './packageDataResource.service';
import { PackageDataResourceService } from './packageDataResource.service';
export * from './packageDataTagsResource.service';
import { PackageDataTagsResourceService } from './packageDataTagsResource.service';
export * from './packageFileResource.service';
import { PackageFileResourceService } from './packageFileResource.service';
export * from './packageVersionResource.service';
import { PackageVersionResourceService } from './packageVersionResource.service';
export * from './packageVersionRuleResource.service';
import { PackageVersionRuleResourceService } from './packageVersionRuleResource.service';
export * from './tagMasterResource.service';
import { TagMasterResourceService } from './tagMasterResource.service';
export * from './vehiclePackageResource.service';
import { VehiclePackageResourceService } from './vehiclePackageResource.service';
export * from './resetFaultResource.service';
import { ResetFaultResourceService } from './resetFaultResource.service';
export * from './tblActionMasterResource.service';
import { TblActionMasterResourceService } from './tblActionMasterResource.service';
export * from './tblActionResource.service';
import { TblActionResourceService } from './tblActionResource.service';
export * from './tblActionStatusHistoryResource.service';
import { TblActionStatusHistoryResourceService } from './tblActionStatusHistoryResource.service';
export * from './tblFaultMasterResource.service';
import { TblFaultMasterResourceService } from './tblFaultMasterResource.service';
export * from './tblFaultResource.service';
import { TblFaultResourceService } from './tblFaultResource.service';
export * from './tblParamCustomThresholdResource.service';
import { TblParamCustomThresholdResourceService } from './tblParamCustomThresholdResource.service';
export * from './tblParameterMasterResource.service';
import { TblParameterMasterResourceService } from './tblParameterMasterResource.service';
export * from './tblParameterResource.service';
import { TblParameterResourceService } from './tblParameterResource.service';
export * from './tblStatusMasterResource.service';
import { TblStatusMasterResourceService } from './tblStatusMasterResource.service';
export * from './commandExecutionResource.service';
import { CommandExecutionResourceService } from './commandExecutionResource.service';
export * from './commandResource.service';
import { CommandResourceService } from './commandResource.service';
export * from './deviceResources.service';
import { DeviceResourcesService } from './deviceResources.service';
export * from './campaignResource.service';
import { CampaignResourceService } from './campaignResource.service';
export * from './deviceResource.service';
import { DeviceResourceService } from './deviceResource.service';
export * from './deviceUpdateResource.service';
import { DeviceUpdateResourceService } from './deviceUpdateResource.service';
export * from './updateResource.service';
import { UpdateResourceService } from './updateResource.service';
export * from './campaignDataResource.service';
import { CampaignDataResourceService } from './campaignDataResource.service';
export * from './campaignRequestResource.service';
import { CampaignRequestResourceService } from './campaignRequestResource.service';
export * from './faultController.service';
import { FaultControllerService } from './faultController.service';
export * from './hubConnStringController.service';
import { HubConnStringControllerService } from './hubConnStringController.service';
export * from './referenceDataFilesController.service';
import { ReferenceDataFilesControllerService } from './referenceDataFilesController.service';
export * from './protocolResource.service';
import { ProtocolResourceService } from './protocolResource.service';
export * from './otaTypeResource.service';
import { OtaTypeResourceService } from './otaTypeResource.service';
export * from './binaryFileDetailsResource.service';
import { BinaryFileDetailsResourceService } from './binaryFileDetailsResource.service';
export * from './softwareVersionResource.service';
import { SoftwareVersionResourceService } from './softwareVersionResource.service';
export * from './batchDetailResource.service';
import { BatchDetailResourceService } from './batchDetailResource.service';
export * from './pauseCampaignRequestResource.service';
import { PauseCampaignRequestResourceService } from './pauseCampaignRequestResource.service';
export * from './kdmServerResource.service';
import { KdmServerResourceService } from './kdmServerResource.service';


export const APIS = [AccountResourceService, ProtocolResourceService, OtaTypeResourceService,
    UserAssetPermissionResourceService, UserResourceService, DeviceControllerService,
    DeviceGroupControllerService, DeviceTypeControllerService,
    HubConnStringControllerService, ContentDataMappingResourceService,
    ContentDataResourceService, ContentDataTagsResourceService,
    ContentVersionResourceService, DevicePackageResourceService,
    FileUploadRequestResourceService, ManifestVersionResourceService,
    PackageDataResourceService, PackageDataTagsResourceService,
    PackageFileResourceService, PackageVersionResourceService,
    PackageVersionRuleResourceService, TagMasterResourceService,
    VehiclePackageResourceService, ResetFaultResourceService,
    TblActionMasterResourceService, TblActionResourceService,
    TblActionStatusHistoryResourceService, TblFaultMasterResourceService,
    TblFaultResourceService, TblParamCustomThresholdResourceService,
    TblParameterMasterResourceService, TblParameterResourceService,
    TblStatusMasterResourceService, CommandExecutionResourceService,
    CommandResourceService, DeviceResourcesService, CampaignResourceService,
    DeviceResourceService, DeviceUpdateResourceService, UpdateResourceService,
    CommandExecutionResourceService, CommandResourceService,
    CampaignDataResourceService, CampaignRequestResourceService,
    FaultControllerService, HubConnStringControllerService,
    ReferenceDataFilesControllerService, PackageVersionRuleResourceService,
    SoftwareVersionResourceService, BinaryFileDetailsResourceService,
    BatchDetailResourceService, PauseCampaignRequestResourceService,
    KdmServerResourceService, PackageDataResourceService];
