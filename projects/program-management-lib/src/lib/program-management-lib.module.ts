import { NgModule } from '@angular/core';
import { ProgramManagementLibComponent } from './program-management-lib.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProgramComponent } from './components/screens/create-program/create-program.component';
import { ProgramManagementRoutingModule } from './program-management-routing.module';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatDividerModule} from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioButton, MatRadioModule } from '@angular/material/radio';
import { ViewAllComponent } from './components/screens/view-all/view-all.component';
import { ProjectsComponent } from './components/screens/projects/projects.component';
import { ProgramSelectionPopupComponent } from './components/popups/program-selection-popup/program-selection-popup.component';
import { SubmitPopupComponent } from './components/popups/submit-popup/submit-popup.component';
import { JoinProgramPopupComponent } from './components/popups/join-program-popup/join-program-popup.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ViewMyProgramsComponent } from './components/screens/view-my-programs/view-my-programs.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CreateProgramToolComponent } from './components/screens/create-program-tool/create-program-tool.component';
import { NewProgramDocumentationComponent } from './components/screens/new-program-documentation/new-program-documentation.component';
import { UploadPopupComponent } from './components/popups/upload-popup/upload-popup.component';
import { UploadSuccessComponent } from './components/popups/upload-success/upload-success.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
/*
    // jscpd:ignore-start
  */



@NgModule({
  declarations: [
    ProgramManagementLibComponent,
    DashboardComponent,
    CreateProgramComponent,
    ViewAllComponent,
    ProjectsComponent,
    ProgramSelectionPopupComponent,
    SubmitPopupComponent,
    JoinProgramPopupComponent,
    ViewMyProgramsComponent,
    CreateProgramToolComponent,
    NewProgramDocumentationComponent,
    UploadPopupComponent,
    UploadSuccessComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    ProgramManagementRoutingModule,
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
    MatPaginatorModule,
    MatProgressSpinnerModule
  ],
  exports: [
    ProgramManagementLibComponent
  ],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false }
    }
  ],
})
export class ProgramManagementLibModule { }
 /*
    // jscpd:ignore-end
  */