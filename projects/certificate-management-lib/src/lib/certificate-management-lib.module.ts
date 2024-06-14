import { NgModule } from '@angular/core';
import { CertificateManagementLibComponent } from './certificate-management-lib.component';
import { CertificateManagementLibRoutingModule } from './certificate-management-lib-routing.module'
import { GenerateCertificateComponent } from './screens/generate-certificate/generate-certificate.component';
import { CommonLibModule } from 'common-lib';



@NgModule({
  declarations: [
    CertificateManagementLibComponent,
    GenerateCertificateComponent
  ],
  imports: [
    CertificateManagementLibRoutingModule,
    CommonLibModule,
  ],
  exports: [
    CertificateManagementLibComponent
  ]
})
export class CertificateManagementLibModule { }
