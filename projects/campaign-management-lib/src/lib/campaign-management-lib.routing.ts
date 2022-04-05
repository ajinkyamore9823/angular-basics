import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CampaignDetailsScreenComponent } from "./components/screens/campaign-details-screen/campaign-details-screen.component";
import { ConfigTableDetailsComponent } from "./components/screens/config-table/config-table-details/config-table-details.component";
import { ConfigTableViewComponent } from "./components/screens/config-table/config-table-view/config-table-view.component";
import { UploadTablePackagesComponent } from "./components/screens/config-table/upload-table-packages/upload-table-packages.component";
import { CampaignListScreenComponent } from "./components/screens/campaign-list-screen/campaign-list-screen.component";
import { NewCampaignScreenComponent } from "./components/screens/new-campaign-screen/new-campaign-screen.component";

const routes = [
    {path : 'list', component : CampaignListScreenComponent},
    { path: 'details/:id', component: CampaignDetailsScreenComponent },
    { path: 'new-campaign', component: NewCampaignScreenComponent },
    { path: 'config-table-details', component: ConfigTableDetailsComponent },
    { path: 'config-table-view', component: ConfigTableViewComponent },
    { path: 'upload-table-package', component: UploadTablePackagesComponent },
    { path: '**', redirectTo: '/screens/campaign-management/details', pathMath: 'full' },
    { path: '**', redirectTo: '/screens/campaign-management/list', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
