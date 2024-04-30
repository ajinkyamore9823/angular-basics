import { DashboardProgrammLibComponent } from './dashboard-programm-lib.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatDividerModule} from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { DashboardProgrammRoutingModule } from './dashboard-programm-routing.module'
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JoinProgramComponent } from './components/screens/join-program/join-program.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ProjectCreateComponent } from './components/screens/project-create/project-create.component';
import { TCPopupComponent } from './components/popups/t-c-popup/t-c-popup.component';
import { MatDialogModule } from '@angular/material/dialog';
import { ProgramCreateComponent } from './components/screens/program-create/program-create.component';
import { DeletePopupComponent } from './components/screens/delete-popup/delete-popup.component';
import { ViewAllComponent } from './components/screens/view-all/view-all.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { ProgramSelectionPopupComponent } from './components/popups/program-selection-popup/program-selection-popup.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioButton, MatRadioModule } from '@angular/material/radio';
import { SubmitPopupComponent } from './components/popups/submit-popup/submit-popup.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    DashboardProgrammLibComponent,
    PackagesScreenComponent,
    JoinProgramComponent,
    ProjectCreateComponent,
    TCPopupComponent,
    ProgramCreateComponent,
    DeletePopupComponent,
    ViewAllComponent,
    DashboardComponent,
    ProgramSelectionPopupComponent,
    SubmitPopupComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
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
    DashboardProgrammRoutingModule,
    FlexLayoutModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule
  ],
  exports: [
    DashboardProgrammLibComponent
  ],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false }
    }
  ],
  
})

export class DashboardProgrammLibModule {
  constructor(private _formBuilder: FormBuilder) {}

 }
