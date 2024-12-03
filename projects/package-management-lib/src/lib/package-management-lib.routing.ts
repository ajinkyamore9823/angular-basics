import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';

const routes = [
    { path: 'packages', component: PackagesScreenComponent },
    // { path: '**', redirectTo: '/screens/remote-software-management/packages', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PackageManagementRoutingModule { }
