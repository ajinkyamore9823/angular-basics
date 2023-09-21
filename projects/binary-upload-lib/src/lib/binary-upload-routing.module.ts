import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';


const routes = [
  { path: 'packages', component: PackagesScreenComponent },


  { path: 'new', component: NewPackagesScreenComponent },


  { path: '**', redirectTo: '/screens/binary-upload/upload', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class BinaryUploadRoutingModule { }
