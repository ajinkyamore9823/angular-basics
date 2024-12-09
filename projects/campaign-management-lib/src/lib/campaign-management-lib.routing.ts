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
import { CheckPermissionGuard, roleAuthorityGuard, UserAuthority } from 'common-lib';
import { CampaignDashboardComponent } from './components/screens/campaign-dashboard/campaign-dashboard.component';


const routes = [
   
//{ path: 'batch-details/:id', component : BatchCampaignDetailsScreenComponent},
    {path : 'list', component : CampaignListScreenComponent},
    {path : 'create-campaign', component : CreateSoftwareCampaignComponent},
    { path: 'details/:id', component: CampaignDetailsScreenComponent },
    { path: 'new-campaign', component: NewCampaignScreenComponent },
    { path: 'config-table-view', component: ConfigTableViewComponent },
    { path: 'config-table-details', component: ConfigTableDetailsComponent },
    { path: 'upload-table-package', component: UploadTablePackagesComponent },
    {path : 'software-list', component : SoftwareCampaignListScreenComponent, data:{requiredPermission:UserAuthority.CAMPAIGNS.VIEW_ALL_CAMPAIGNS }, canActivate:[CheckPermissionGuard]},
    { path: 'software-details/:id', component: SoftwareCampaignDetailsScreenComponent },
    { path: 'software-new-campaign', component: SoftwareNewCampaignScreenComponent,  data:{requiredPermission:UserAuthority.CAMPAIGNS.CREATE_CAMPAIGN }, canActivate:[CheckPermissionGuard] },
    { path: 'campaign-dashboard', component: CampaignDashboardComponent, canActivate:[roleAuthorityGuard], data: { screen: 'Campaign Dashboard' }  },
    // { path: '**', redirectTo: '/screens/remote-software-management/list', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
