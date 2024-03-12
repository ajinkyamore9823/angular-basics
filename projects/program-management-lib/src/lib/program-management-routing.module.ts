import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProgramComponent } from './components/screens/create-program/create-program.component';
import { ViewAllComponent } from './components/screens/view-all/view-all.component';
import { ProjectsComponent } from './components/screens/projects/projects.component';
import { ViewMyProgramsComponent } from './components/screens/view-my-programs/view-my-programs.component';
import { CreateProgramToolComponent } from './components/screens/create-program-tool/create-program-tool.component';
import { NewProgramDocumentationComponent } from './components/screens/new-program-documentation/new-program-documentation.component';


const routes = [
	{ path: 'programs', component: DashboardComponent },
	{ path: 'create-program', component: CreateProgramComponent },
	{ path: 'create-program-tool', component: CreateProgramToolComponent },
	{ path: 'view-all-programs', component: ViewAllComponent },
	{ path: 'projects', component: ProjectsComponent },
	{ path: 'view-my-programs', component: ViewMyProgramsComponent },
	{ path: 'program-documentation', component: NewProgramDocumentationComponent },
	{ path: '**', redirectTo: '/screens/program-management/programs', pathMath: 'full' },
];

@NgModule({
	declarations: [],
	imports: [
		CommonModule,
		RouterModule.forChild(routes)
	],
	exports: [RouterModule]
})
export class ProgramManagementRoutingModule { }
