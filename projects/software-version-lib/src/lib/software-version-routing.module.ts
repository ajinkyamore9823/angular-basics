import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { PopupScreenComponent } from './components/screens/popup-screen/popup-screen.component';


const routes = [
  { path: 'software-version-packages', component: PackagesScreenComponent },


  { path: 'popup', component: PopupScreenComponent },


  // { path: '**', redirectTo: '/screens/software-version/version', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class SoftwareVersionRoutingModule { }
