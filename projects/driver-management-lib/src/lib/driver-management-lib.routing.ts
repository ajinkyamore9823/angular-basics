import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { DriverDetailsScreenComponent } from "./screens/driver-details-screen/driver-details-screen.component";

const routes = [
    {
        path: 'driver-details', component: DriverDetailsScreenComponent
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class DriverManagementRoutingModule { }