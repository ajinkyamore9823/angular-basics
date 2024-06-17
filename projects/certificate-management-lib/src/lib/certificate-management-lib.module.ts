import { NgModule } from '@angular/core';
import { CertificateManagementLibComponent } from './certificate-management-lib.component';
import { CertificateManagementLibRoutingModule } from './certificate-management-lib-routing.module'
import { GenerateCertificateComponent } from './screens/generate-certificate/generate-certificate.component';
import { CommonLibModule } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RootCertificateComponent } from './screens/root-certificate/root-certificate.component';
import { IntermediateCertificateComponent } from './screens/intermediate-certificate/intermediate-certificate.component';
import { DefaultCertificateComponent } from './screens/default-certificate/default-certificate.component';
import { CommonModule } from '@angular/common';


@NgModule({
  declarations: [
    CertificateManagementLibComponent,
    GenerateCertificateComponent,
    RootCertificateComponent,
    IntermediateCertificateComponent,
    DefaultCertificateComponent,
  ],
  imports: [
    CertificateManagementLibRoutingModule,
    CommonLibModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  exports: [
    CertificateManagementLibComponent
  ]
})
export class CertificateManagementLibModule { }
