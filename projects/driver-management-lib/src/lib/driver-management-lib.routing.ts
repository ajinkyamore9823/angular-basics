import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { DriverDetailsScreenComponent } from "./screens/driver-details-screen/driver-details-screen.component";
import { CheckPermissionGuard, UserAuthority } from 'common-lib';

const routes = [
    {
        path: 'driver-details', component: DriverDetailsScreenComponent, canActivate:[CheckPermissionGuard]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class DriverManagementRoutingModule { }