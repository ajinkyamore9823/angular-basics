import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { CheckPermissionGuard, UserAuthority } from 'common-lib';

const routes = [
  { path: 'binary-packages', component: PackagesScreenComponent, canActivate:[CheckPermissionGuard] },


  { path: 'binary-new', component: NewPackagesScreenComponent, data:{requiredPermission:UserAuthority.FILE_MANAGEMENT.UPLOAD_BINARY_FILE}, canActivate:[CheckPermissionGuard]  },


  // { path: '**', redirectTo: '/screens/remote-software-management/upload', pathMath: 'full' },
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
