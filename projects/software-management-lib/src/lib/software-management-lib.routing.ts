import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { PackagesDetailsComponent } from './components/screens/packages-details/packages-details.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { BinaryScreenComponent } from './components/screens/binary-screen/binary-screen.component';

const routes = [
    { path: 'packages', component: PackagesScreenComponent },
    { path: 'new', component: NewPackagesScreenComponent },
    { path: 'details/:id', component: PackagesDetailsComponent },
    { path: 'binary', component:BinaryScreenComponent},
    { path: '**', redirectTo: '/screens/software-management/packages', pathMath: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SoftwareManagementRoutingModule { }
