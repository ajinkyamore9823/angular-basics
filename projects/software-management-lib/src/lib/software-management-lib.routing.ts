import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { PackagesDetailsComponent } from './components/screens/packages-details/packages-details.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { BinaryScreenComponent } from './components/screens/binary-screen/binary-screen.component';
import { CheckPermissionGuard, UserAuthority } from 'common-lib';

const routes = [
    { path: 'packages', component: PackagesScreenComponent, canActivate:[CheckPermissionGuard]},
    { path: 'new', component: NewPackagesScreenComponent },
    { path: 'details/:id', component: PackagesDetailsComponent },
    { path: 'binary', component:BinaryScreenComponent},
    { path: '**', redirectTo: '/screens/remote-software-managements/packages', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SoftwareManagementRoutingModule { }
