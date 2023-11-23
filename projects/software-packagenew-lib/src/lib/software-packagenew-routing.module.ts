import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { RouterModule } from '@angular/router';
// import { PackagesDetailsComponent } from './components/screens/packages-details/packages-details.component';

const routes = [
  // { path: 'packages', component: PackagesScreenComponent },
  // { path: 'details/:id', component: PackagesDetailsComponent },

  { path: '**', redirectTo: '/screens/software-packagenew/packages', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class SoftwarePackagenewRoutingModule { }
