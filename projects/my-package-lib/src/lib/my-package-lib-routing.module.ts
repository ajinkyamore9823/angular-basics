import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { CommonModule } from '@angular/common';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

const routes = [
  // { path: 'packages', component: PackagesScreenComponent },
  
  { path: '**', redirectTo: '/screens/my-package/packages', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class MyPackageLibRoutingModule { }
