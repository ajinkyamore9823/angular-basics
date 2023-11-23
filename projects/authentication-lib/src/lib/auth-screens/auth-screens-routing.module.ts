import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginScreenGuard } from '../authentication/login-screen.guard';
import { LoginComponent } from './login/login.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { AuthScreensLayoutComponent } from './auth-screens-layout/auth-screens-layout.component';
import { AuthenticationGuard } from '../authentication/authentication.guard';

const routes: Routes = [
  {
    path: 'auth',
    component: AuthScreensLayoutComponent,
    children: [
      { path: 'login',
        component: LoginComponent,
        canActivate: [LoginScreenGuard] },
      {
        path: 'reset-password',
        component: ResetPasswordComponent,
        canActivate: [AuthenticationGuard]
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent,
        canActivate: [LoginScreenGuard]
      }
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class AuthScreensRoutingModule { }