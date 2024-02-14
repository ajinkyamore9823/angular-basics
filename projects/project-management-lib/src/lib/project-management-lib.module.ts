import { NgModule } from '@angular/core';
import { ProjectManagementLibComponent } from './project-management-lib.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProjectComponent } from './components/screens/create-project/create-project.component';
import { ProjectManagementLibRoutingModule } from './project-management-lib-routing.module';



@NgModule({
  declarations: [
    ProjectManagementLibComponent,
    DashboardComponent,
    CreateProjectComponent
  ],
  imports: [
    ProjectManagementLibRoutingModule
  ],
  exports: [
    ProjectManagementLibComponent
  ]
})
export class ProjectManagementLibModule { }
