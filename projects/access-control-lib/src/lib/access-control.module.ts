import { NgModule } from '@angular/core';
import { NgxPermissionsModule , NgxPermissionsService} from 'ngx-permissions';


@NgModule({
  declarations: [],
  providers: [
    NgxPermissionsService
  ],
  imports: [
    NgxPermissionsModule.forChild()
  ],
  exports: [
    NgxPermissionsModule
  ]
})
export class AccessControlModule { }
