import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { JoinProgramComponent } from './components/screens/join-program/join-program.component';


const routes = [
  { path: 'packages', component: PackagesScreenComponent },
  { path: 'join' ,  component: JoinProgramComponent},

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
