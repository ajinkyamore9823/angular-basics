import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginScreenGuard } from '../authentication/login-screen.guard';
import { LoginComponent } from './login/login.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { AuthScreensLayoutComponent } from './auth-screens-layout/auth-screens-layout.component';

const routes: Routes = [
  {
    path: 'auth',
    component: AuthScreensLayoutComponent, canActivate: [LoginScreenGuard],
    children: [
      { path: 'login', component: LoginComponent },
      {
        path: 'reset-password',
        component: ResetPasswordComponent
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent
      }
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class AuthScreensRoutingModule { }