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
import { DownloadCertificateComponent } from './screens/download-certificate/download-certificate.component';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatIconModule } from '@angular/material/icon';
import { SuccessPopupComponent } from './popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from './popups/error-popup/error-popup.component';
import { MatDialogModule } from '@angular/material/dialog';


@NgModule({
  declarations: [
    CertificateManagementLibComponent,
    GenerateCertificateComponent,
    RootCertificateComponent,
    IntermediateCertificateComponent,
    DefaultCertificateComponent,
    DownloadCertificateComponent,
    SuccessPopupComponent,
    ErrorPopupComponent,
  ],
  imports: [
    CertificateManagementLibRoutingModule,
    CommonLibModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    NgbModule,
    MatIconModule,
    MatDialogModule,
  ],
  exports: [
    CertificateManagementLibComponent
  ]
})
export class CertificateManagementLibModule { }
