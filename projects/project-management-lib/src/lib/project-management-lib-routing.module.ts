import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';


const routes = [
	{ path: 'dashboard', component: DashboardComponent },
	{ path: '**', redirectTo: '/screens/project-management/projects', pathMath: 'full' },
];

@NgModule({
	declarations: [],
	imports: [
		CommonModule,
		RouterModule.forChild(routes)
	],
	exports: [RouterModule]
})
export class ProjectManagementLibRoutingModule { }
