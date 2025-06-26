import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CampaignDetailsScreenComponent } from "./components/screens/config-table-campaign/campaign-details-screen/campaign-details-screen.component";
import { ConfigTableViewComponent } from "./components/screens/config-table/config-table-view/config-table-view.component";
import { UploadTablePackagesComponent } from "./components/screens/config-table/upload-table-packages/upload-table-packages.component";
import { CampaignListScreenComponent } from "./components/screens/config-table-campaign/campaign-list-screen/campaign-list-screen.component";
import { NewCampaignScreenComponent } from "./components/screens/config-table-campaign/new-campaign-screen/new-campaign-screen.component";
import { SoftwareCampaignListScreenComponent } from "./components/screens/software-campaign/software-campaign-list-screen/software-campaign-list-screen.component";
import { SoftwareCampaignDetailsScreenComponent } from "./components/screens/software-campaign/software-campaign-details-screen/software-campaign-details-screen.component";
import { SoftwareNewCampaignScreenComponent } from "./components/screens/software-campaign/software-new-campaign-screen/software-new-campaign-screen.component";
import { ConfigTableDetailsComponent } from "./components/screens/config-table/config-table-details/config-table-details.component";
import { CreateSoftwareCampaignComponent } from "./components/screens/software-campaign/create-software-campaign/create-software-campaign.component";
import { CreateConfigurationCampaignComponent } from "./components/screens/config-table-campaign/new-campaign-screen/create-configuration-campaign/create-configuration-campaign.component";
import { CheckPermissionGuard, UserAuthority } from 'common-lib';
import { OtaSoftwareTcuComponent } from "./components/screens/ota-software-tcu/ota-software-tcu.component";
import { UserAuthorityPaccarPoc } from "common-lib";
import { VehicleMonitoringComponent } from "./components/screens/vehicle-monitoring/vehicle-monitoring.component";
import { ConfigurationComponent } from "./ECU/pages/configuration/configuration.component";
import { IndexComponent } from "./ECU/index/index.component";
import { ConfigAuthFeatureDetailComponent } from "./ECU/pages/config-auth-feature-detail/config-auth-feature-detail.component";
import { ConfigAuthoringComponent } from "./ECU/pages/config-authoring/config-authoring.component";
import { ConfigDefinitionDetailsComponent } from "./ECU/pages/config-definition/config-definition-details/config-definition-details.component";
import { ConfigDefinitionComponent } from "./ECU/pages/config-definition/config-definition/config-definition.component";
import { DefinitionsComponent } from "./ECU/pages/config-definition/definitions/definitions.component";
import { NetworkDataSelectionComponent } from "./ECU/pages/config-definition/network-data-selection/network-data-selection.component";
import { SamplingInstructionsComponent } from "./ECU/pages/config-definition/sampling-instructions/sampling-instructions.component";
import { SimpleEventComponent } from "./ECU/pages/config-definition/simple-event/simple-event.component";
import { ExportConfigurationComponent } from "./ECU/pages/export/export-configuration/export-configuration.component";
import { ExportOptionComponent } from "./ECU/pages/export/export-option/export-option.component";
import { ToolSettingComponent } from "./ECU/pages/tool-setting/tool-setting.component";

const routes = [
   
//{ path: 'batch-details/:id', component : BatchCampaignDetailsScreenComponent},
    {path : 'list', component : CampaignListScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}},
    {path : 'create-campaign', component : CreateSoftwareCampaignComponent,data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN}},
    {path : 'create-config-campaign', component : CreateConfigurationCampaignComponent},
    { path: 'details/:id', component: CampaignDetailsScreenComponent,
        data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}
     },
    { path: 'new-campaign', component: NewCampaignScreenComponent, data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN} },
    { path: 'config-table-view', component: ConfigTableViewComponent },
    { path: 'config-table-details', component: ConfigTableDetailsComponent },
    { path: 'upload-table-package', component: UploadTablePackagesComponent },
    {path : 'software-list', component : SoftwareCampaignListScreenComponent, data:{requiredPermission:UserAuthorityPaccarPoc.PROFILE.VIEW_USER_CAMPAIGNS}},
    { path: 'software-details/:id', component: SoftwareCampaignDetailsScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.CAMPAIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}},
    { path: 'software-new-campaign', component: SoftwareNewCampaignScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN}},
    { path: 'ota-software-tcu', component: OtaSoftwareTcuComponent },
    { path: 'vehicle-monitoring', component: VehicleMonitoringComponent },

    { path: 'home', component: IndexComponent },
    { path: 'config', component: ConfigurationComponent },
    { path: 'config-authoring/:id', component: ConfigAuthoringComponent },
    { path: 'config-feature/:id', component: ConfigAuthFeatureDetailComponent },
    { path: 'config-def/:id', component: DefinitionsComponent },
    { path: 'config-def-option/:id1/:id2', component: ConfigDefinitionComponent },
    { path: 'config-def-detail/:id1/:id2', component: ConfigDefinitionDetailsComponent },
    { path: 'config-def-network/:id1/:id2', component: NetworkDataSelectionComponent },
    { path: 'sampling-instruction/:id1/:id2', component: SamplingInstructionsComponent },
    { path: 'simple-event/:id1/:id2', component: SimpleEventComponent },
    { path: 'export-option', component: ExportOptionComponent },
    { path: 'export-configuration', component: ExportConfigurationComponent },
    { path: 'tool-setting', component: ToolSettingComponent },





    { path: '**', redirectTo: '/screens/campaign-management/list', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
