import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { JoinProgramComponent } from './components/screens/join-program/join-program.component';
import { ProjectCreateComponent } from './components/screens/project-create/project-create.component';
import { TCPopupComponent } from './components/popups/t-c-popup/t-c-popup.component';
import { ProgramCreateComponent } from './components/screens/program-create/program-create.component';
import { ViewAllComponent } from './components/screens/view-all/view-all.component';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';


const routes = [
  { path: 'packages', component: PackagesScreenComponent },
  { path: 'dashboard', component: DashboardComponent},
  { path: 't-c-popup', component: TCPopupComponent },
  { path: 'program-create' ,  component: ProgramCreateComponent},
  { path: 'join' ,  component: JoinProgramComponent},
  { path: 'project-create' ,  component: ProjectCreateComponent},
  { path: 'project-edit', component: ProjectCreateComponent},
  { path: 'view' , component: ViewAllComponent},
  { path: '**', redirectTo: '/screens/dashboard-programm/programm', pathMath: 'full' },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class DashboardProgrammRoutingModule { }
