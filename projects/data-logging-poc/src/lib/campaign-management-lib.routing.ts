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

const routes = [
   
//{ path: 'batch-details/:id', component : BatchCampaignDetailsScreenComponent},
    {path : 'list', component : CampaignListScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}, canActivate:[CheckPermissionGuard]},
    {path : 'create-campaign', component : CreateSoftwareCampaignComponent,data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN}, canActivate:[CheckPermissionGuard]},
    {path : 'create-config-campaign', component : CreateConfigurationCampaignComponent},
    { path: 'details/:id', component: CampaignDetailsScreenComponent,
        data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}, canActivate:[CheckPermissionGuard]
     },
    { path: 'new-campaign', component: NewCampaignScreenComponent, data:{requiredPermission:UserAuthorityPaccarPoc.DL_CAMAPIGNS.CREATE_DATA_LOGGING_CAMPAIGN}, canActivate:[CheckPermissionGuard] },
    { path: 'config-table-view', component: ConfigTableViewComponent },
    { path: 'config-table-details', component: ConfigTableDetailsComponent },
    { path: 'upload-table-package', component: UploadTablePackagesComponent },
    {path : 'software-list', component : SoftwareCampaignListScreenComponent, data:{requiredPermission:UserAuthorityPaccarPoc.PROFILE.VIEW_USER_CAMPAIGNS}, canActivate:[CheckPermissionGuard]},
    { path: 'software-details/:id', component: SoftwareCampaignDetailsScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.CAMPAIGNS.VIEW_CAMPAIGN_LIST_AND_SUMMARY}, canActivate:[CheckPermissionGuard] },
    { path: 'software-new-campaign', component: SoftwareNewCampaignScreenComponent,data:{requiredPermission:UserAuthorityPaccarPoc.CAMPAIGNS.CREATE_CAMPAIGN}, canActivate:[CheckPermissionGuard]},
    { path: 'ota-software-tcu', component: OtaSoftwareTcuComponent },
    { path: '**', redirectTo: '/screens/campaign-management/list', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
