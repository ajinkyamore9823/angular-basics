import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyPackageLibModule } from 'projects/my-package-lib/src/lib/my-package-lib.module';
// import { MyPackageLibModule } from 'projects/my-package-lib/src/projects';
// import { MyPackageLibModule } from 'my-package-lib';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MyPackageLibModule

  ]
})
export class MyPackageModule { }
