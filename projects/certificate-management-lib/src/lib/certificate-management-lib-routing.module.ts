import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GenerateCertificateComponent } from './screens/generate-certificate/generate-certificate.component';
import { DownloadCertificateComponent } from './screens/download-certificate/download-certificate.component';

const routes: Routes = [
	{ path: 'generate-certificate', component: GenerateCertificateComponent },
  { path: 'generate-certificate/:tab', component: GenerateCertificateComponent},
  { path: 'download-certificate', component: DownloadCertificateComponent},
  { path: '' , component:GenerateCertificateComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CertificateManagementLibRoutingModule { }
