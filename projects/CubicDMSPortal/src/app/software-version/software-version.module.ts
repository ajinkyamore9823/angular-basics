import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoftwarePackagenewLibModule } from 'projects/software-packagenew-lib/src/projects';
import { SoftwareVersionLibModule } from 'projects/software-version-lib/src/public-api';
//import { SoftwareVersionLibModule } from 'software-version-lib';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    SoftwareVersionLibModule
  ]
})
export class SoftwareVersionModule{ }
