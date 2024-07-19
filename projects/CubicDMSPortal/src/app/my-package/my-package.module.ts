import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyPackageLibModule } from 'projects/my-package-lib/src/projects';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MyPackageLibModule

  ]
})
export class MyPackageModule { }
