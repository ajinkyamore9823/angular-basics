import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoftwarePackagenewLibModule } from 'projects/software-packagenew-lib/src/projects';
import { BinaryUploadLibModule } from 'projects/binary-upload-lib/src/public-api';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BinaryUploadLibModule
  ]
})
export class BinaryUploadModule{ }
