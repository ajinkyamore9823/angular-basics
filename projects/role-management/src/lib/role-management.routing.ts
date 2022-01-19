import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BaseLayoutComponent } from "./components/base-layout/base-layout.component";


const routes = [
    {
        path: '', component: BaseLayoutComponent,
        children: [
            // { path: 'customer-selection', component: CustomerSelectionScreenComponent }
        ]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class RoleManagementRoutingModule { }
