import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CampaignDetailsScreenComponent } from "./components/screens/campaign-details-screen/campaign-details-screen.component";
import { CampaignListScreenComponent } from "./components/screens/campaign-list-screen/campaign-list-screen.component";
import { NewCampaignScreenComponent } from "./components/screens/new-campaign-screen/new-campaign-screen.component";

const routes = [
    {path : 'list', component : CampaignListScreenComponent},
    { path: 'details/:id', component: CampaignDetailsScreenComponent },
    { path: 'new-campaign', component: NewCampaignScreenComponent },
    { path: '**', redirectTo: '/screens/campaign-management/list', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
