import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GenerateCertificateComponent } from './screens/generate-certificate/generate-certificate.component';

const routes: Routes = [
	{ path: 'generate-certificate', component: GenerateCertificateComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CertificateManagementLibRoutingModule { }
