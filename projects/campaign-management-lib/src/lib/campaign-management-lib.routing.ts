import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CampaignDetailsScreenComponent } from "./components/screens/campaign-details-screen/campaign-details-screen.component";
import { NewCampaignScreenComponent } from "./components/screens/new-campaign-screen/new-campaign-screen.component";

const routes = [
    { path: 'details', component: CampaignDetailsScreenComponent },
    { path: 'new-campaign', component: NewCampaignScreenComponent },
    { path: '**', redirectTo: '/screens/campaign-management/details', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
