import { NgModule } from '@angular/core';
import { ProgramManagementLibComponent } from './program-management-lib.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProgramComponent } from './components/screens/create-program/create-program.component';
import { ProgramManagementLibRoutingModule } from './program-management-lib-routing.module';



@NgModule({
  declarations: [
    ProgramManagementLibComponent,
    DashboardComponent,
    CreateProgramComponent
  ],
  imports: [
    ProgramManagementLibRoutingModule
  ],
  exports: [
    ProgramManagementLibComponent
  ]
})
export class ProgramManagementLibModule { }
