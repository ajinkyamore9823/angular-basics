import { NgModule } from '@angular/core';
import { ProjectManagementLibComponent } from './project-management-lib.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProjectComponent } from './components/screens/create-project/create-project.component';
import { ProjectManagementLibRoutingModule } from './project-management-lib-routing.module';
import { TermsConditionPopupComponent } from './components/screens/terms-condition-popup/terms-condition-popup.component';
import { SubmitPopupComponent } from './components/screens/submit-popup/submit-popup.component';
import { ProgramSelectionPopupComponent } from './components/screens/program-selection-popup/program-selection-popup.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { CommonLibModule } from 'common-lib';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
/*
    // jscpd:ignore-start
  */
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    ProjectManagementLibComponent,
    DashboardComponent,
    CreateProjectComponent,
    TermsConditionPopupComponent,
    SubmitPopupComponent,
    ProgramSelectionPopupComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    ProjectManagementLibRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatSidenavModule,
    MatDividerModule,
    MatListModule,
    MatCardModule,
    MatButtonModule,
    NgxChartsModule,
    MatButtonModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    // FlexLayoutModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatProgressSpinnerModule
  ],
  exports: [
    ProjectManagementLibComponent
  ]
})
export class ProjectManagementLibModule { }
/*
    // jscpd:ignore-end
  */