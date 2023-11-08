import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { CommonModule } from '@angular/common';

const routes = [
  // { path: 'packages', component: PackagesScreenComponent },
  
  { path: '**', redirectTo: '/screens/my-package/packages', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class MyPackageLibRoutingModule { }
