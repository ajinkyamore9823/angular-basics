import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './layout/layout.component';
import { RouterModule } from '@angular/router';
import { ScreensModule } from '../screens/screens.module';
import { PolicyLibModule } from 'policy-lib';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { AuthenticationGuard } from 'authentication-lib';
import { LocalStorageService, CommonLibModule } from 'common-lib';


@NgModule({
  declarations: [LayoutComponent],
  imports: [
    CommonModule,
    RouterModule,
    ScreensModule,
    TabsModule.forRoot(),
    SharedMaterialLibModule,
    CommonLibModule
  ],

  providers: [AuthenticationGuard , LocalStorageService]

})

/*
Applicationlayout module to import and render layout components from common-lib
*/
export class LayoutModule { }
