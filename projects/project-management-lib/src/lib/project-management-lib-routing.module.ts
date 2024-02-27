import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './components/screens/dashboard/dashboard.component';
import { CreateProjectComponent } from './components/screens/create-project/create-project.component';
import { TermsConditionPopupComponent } from './components/screens/terms-condition-popup/terms-condition-popup.component';


const routes = [
	{ path: 'create-project', component: CreateProjectComponent },
	{ path: 'edit-project', component: CreateProjectComponent },
	{ path: 'new-version', component: CreateProjectComponent },
	{ path: 'terms-condition', component: TermsConditionPopupComponent },
	{ path: 'projects', component: DashboardComponent },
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
