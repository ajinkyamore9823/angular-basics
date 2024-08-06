/*
    // jscpd:ignore-start
*/
import { Router } from '@angular/router';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatHorizontalStepper, MatStepper } from '@angular/material/stepper';
import * as moment from 'moment';
import { HttpClient } from '@angular/common/http';
import { GetAllProjectDataDTO, PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { GetProjectDTO } from 'api-lib/model/getProjectDTO';
import { GetProgramDTO } from 'api-lib/model/getProgramDTO';
import { SubmitPopupComponent } from '../submit-popup/submit-popup.component';
import { ProgramSelectionPopupComponent } from '../program-selection-popup/program-selection-popup.component';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { TranslateService } from '@ngx-translate/core';
/*
    // jscpd:ignore-end
  */


// const single1 = [
//   {
//     name: ' ',
//     value: 0,
//   },
// ];
// const single2 = [
//   {
//     name: ' ',
//     value: 0,
//   },
// ];
// const single3 = [
//   {
//     name: ' ',
//     value: 0,
//   },
// ];
@Component({
  selector: 'lib-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  providers: [{
    provide: STEPPER_GLOBAL_OPTIONS, useValue: { displayDefaultIndicatorType: false }
  }]
})
export class DashboardComponent implements OnInit {

  ACCESS_DENIED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_DOCUMENT.NOT_HAVE_PERMISSION';
  PLEASE_ADD = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PLEASE_ADD';
  PROGRAM_BEFORE_SUBMIT = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROGRAM_BEFORE_SUBMIT';
  PLEASE_WAIT = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PLEASE_WAIT';
  PROJECT_DELETION_PROGRESS = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROJECT_DELETION_PROGRESS';
  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.SUCCESS';
  PROJECT_DELETED_SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROJECT_DELETED_SUCCESS';
  PROJECT_DELETION_FAILED_DUE = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROJECT_DELETION_FAILED_DUE';
  PROJECT_DELETION_FAILED = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROJECT_DELETION_FAILED';
  PROJECT_DELETION_FAILED_DUE_TO = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.PROJECT_DELETION_FAILED_DUE_TO';
  CONFIRM_DELETION_DESC = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.CONFIRM_DELETION_DESC';

  totalProjects: number;
  projects: GetAllProjectDataDTO[] = [];
  rows = [];
  rows1 = [];
  PAGES: number; 
  paginatedRows: any[] = [];
  selectedPageSize: number = 10; 
  CURR_PAGE: number = 1; 

  constructor(public dialog: MatDialog,   public projectResourceService : ProjectDataResourceService, 
    public intercom: IntercomService,
    public programResourceService : ProgramDataResourceService, private router: Router,
    private httpClient: HttpClient,
    private translateService: TranslateService

     /*
    // jscpd:ignore-start
*/
    ) { }

  @ViewChild('stepper') stepper: MatHorizontalStepper;

  searchQuery: string = '';
  view: any[] = [450,200];
  single1: any[] = [];
  single2: any[] = [];
  single3: any[] = [];
  /*
    // jscpd:ignore-end
  */
  
    /*
    // jscpd:ignore-start
  */
  designatedTotal: number;
  Connlabel = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.APPROVED';
  Faultlabel = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.REJECTED';
  Opelabel = 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.SUBMITTED';
  colorScheme1 = {
    domain: ['#15CB35']
  };
  colorScheme2 = {
    domain: ['#F67570']
  };
  colorScheme3 = {
    domain: ['#00B3FF']
  };
  appData: any = {
    "project1": {
      "appName": "MyApp2023",
      "version": "V2.3"
    },
    "project2": {
      "appName": "MyApp2022",
      "version": "V2.3"
    },
    "project3": {
      "appName": "MyApp2022",
      "version": "V2.3"
    }
  };
 
  programs: Array<GetProgramDTO> = []; 
/*
    // jscpd:ignore-end
  */

  isSubmitted: boolean = false;
  selectedProject: GetProjectDTO;
  mappedProgramName: string = '';
  // projectStepCompletedMap: Map<number, boolean> = new Map<number, boolean>();
  selectedStepIndex = -1;

  /*
     // jscpd:ignore-start
   */
  ngOnInit(): void {
    this.fetchTotalProjects();
    this.fetchPrograms() ;
    this.fetchData();
    this.fetchProjects();
    }

  fetchData() {
    // Make API calls to your backend to get data for the pie charts
    this.projectResourceService.getProjectStatusUsingGET().subscribe(data => {
      // Update your chart data based on the response from the backend
      this.single1 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.approvedProject }];
      this.single2 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.rejectedProject }];
      this.single3 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.submittedProject }];

      // Update other properties if needed
      this.designatedTotal = data === null ? 1 : data.totalProject;
    });
  }
   /*
    // jscpd:ignore-end
  */

  fetchTotalProjects() {
    this.projectResourceService.getAllProjectUsingGET(0, 500).subscribe(
      (pageOfProjects: PageOfGetProjectDTO) => {
        this.totalProjects = pageOfProjects.totalElements;
      },
      (error) => {
        console.error('Error fetching total projects:', error);
      }
    );
  }

  /*
    // jscpd:ignore-start
*/
  fetchProjects(): void {
    this.rows = [];
    this.paginatedRows = [];
    this.rows1 = [];
    this.projectResourceService.getAllProjectDataUsingGET(0, 500).subscribe(
      (data: any) => {
        data.content.sort((a, b) => new Date(b.updatedOn).getTime() - new Date(a.updatedOn).getTime());
        // Assuming the data contains an array of projects under the 'content' property
        data.content.forEach((element) => {
          // Set default status and selectedTabIndex
          element.selectedTabIndex = 0;
          // Check project status and update selectedTabIndex accordingly
          if (element.status === 'SUBMITTED') {
            element.selectedTabIndex = 1; // Index of "Submitted" step
          } else if (element.status === 'REVIEWED') {
            element.selectedTabIndex = 2; // Index of "Reviewed" step
          }
        });
  
        this.projects = data.content || [];
        this.rows = data.content || [];
        this.rows = [...this.rows];
        this.rows1 = [...this.rows];
        this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize);
        this.PAGES = this.paginatedRows.length;
        this.CURR_PAGE = 1;
      },
      (error: any) => {
        console.error('Error fetching projects:', error);
      }
    );
  }
  /*
    // jscpd:ignore-end
  */

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  calculatePages() {
    this.PAGES = Math.ceil(this.rows1.length / this.selectedPageSize);
  }
  
  fetchPrograms() {
    this.programResourceService.getAllProgramUsingGET().subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.programs = pageOfPrograms.content;
      },
      (error) => {
        console.error('Error fetching programs:', error);
      }
    );
  }
  

  getVersion(): string | undefined {
    if (this.projects.length > 0 && this.projects[0].binaryFile.length > 0) {
      return this.projects[0].binaryFile[0].version;
    }
    return undefined;
  }

  hasPrograms(project: GetAllProjectDataDTO): boolean {
    return project.programs && project.programs.length > 0;
  }

  getProgramName(project: GetAllProjectDataDTO): string {
    return this.hasPrograms(project) ? project.programs[0].name : '';
  }
  
  applySearch() {}

  createProject() {
    this.router.navigateByUrl('/screens/project-management/create-project');
  }
  
/*
    // jscpd:ignore-start
  */
  submitProject(project: GetAllProjectDataDTO): void {
    const updated_please_add = this.translateService.instant(this.PLEASE_ADD);
    const updated_program_before_submit = this.translateService.instant(this.PROGRAM_BEFORE_SUBMIT);

    // Simulate API call (replace this with your actual submission logic)
    if(this.hasPrograms(project)) {
      const dialogRef = this.dialog.open(PopupComponent, {
        data: {
          title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.SUBMITTING',
          description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.WAIT_WHILE_SUBMIT',
          showLoading: true,
          type:TOASTER_TYPES.LOADING
        },
      });
    this.projectResourceService.updateProjectStatusUsingPUT(project.id).subscribe(
      (response) => {
        // Successful submission
        dialogRef.close();
        
        const successDialogRef = this.dialog.open(SubmitPopupComponent, {
          data: {
            title: 'INFOTAINMENT_MANAGEMENT.PROJECT_MANAGEMENT.DASHBOARD.SUCCESS',
            description: response.successMessage || 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PROJECT_SUBMITTED_SUCCESS',
            progressTitle: '',
            showLoading: false,
          },
        });
  
        setTimeout(() => {
          successDialogRef.close();
        }, 3000); 
      this.fetchTotalProjects();
      this.fetchData();
      this.fetchProjects();
      },
      (error) => {
        // Handle error
        dialogRef.close();
  
        const errorDialogRef = this.dialog.open(PopupComponent, {
          data: {
            title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.ERROR',
            description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.FAILED_SUBMIT',
            progressTitle: '',
            showLoading: false,
            type:TOASTER_TYPES.ERROR
          },
        });
      }
    );
    } else {
      this.intercom.showToaster(updated_please_add, updated_program_before_submit, TOASTER_TYPES.ERROR);
    }
  }
  /*
    // jscpd:ignore-end
  */
  
    /*
    // jscpd:ignore-start
*/
  onDeleteClick(project: any) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_project_deletion_progress = this.translateService.instant(this.PROJECT_DELETION_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_project_deleted_success = this.translateService.instant(this.PROJECT_DELETED_SUCCESS);
    const updated_project_deletion_failed_due= this.translateService.instant(this.PROJECT_DELETION_FAILED_DUE);
    const updated_project_deletion_failed = this.translateService.instant(this.PROJECT_DELETION_FAILED);
    const updated_project_deletion_failed_due_to = this.translateService.instant(this.PROJECT_DELETION_FAILED_DUE_TO);

    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.CONFIRM_DELETION",
        description: this.translateService.instant(this.CONFIRM_DELETION_DESC, { projectName: project.name }),
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster(updated_please_wait, updated_project_deletion_progress, TOASTER_TYPES.LOADING, 20);
        this.projectResourceService.deleteProjectFileUsingDELETE(project.id).subscribe((resp:any)=> {
          if (resp) {
            // const url = "https://sakampdemocentindia01.blob.core.windows.net/infotainment-storage/binary-storage/delete_test-2.4.1/binaryFileForDeleteTesting_01.rpm" + '?' +
            // "sv=2019-07-07&st=2024-02-06T07%3A43%3A52Z&se=2024-02-07T07%3A43%3A52Z&sr=b&sp=rw&sig=qvhkHuuZRMG2%2B%2BsRVIbJ9WO3jTTSz3kH8iXzrR8sRL8%3D&rsce=UTF-8"
            // this.httpClient.delete(url, {
            //   headers: {
            //     'x-ms-blob-type': 'BlockBlob',
            //     'x-ms-version': '2021-02-12',
            //     'Access-Control-Allow-Origin': '*'
            //   }
            // }).subscribe(
            //   (data:any) => {                
            //   },
            //   (error => {
            //     this.intercom.showToaster('Failed to delete project files', 'It was not possible to delete this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
            //   })
            // );
            
            let successMessage = resp.message ? resp.message : updated_project_deleted_success;
            this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
            this.fetchTotalProjects();
            this.fetchProjects();
            this.fetchData();
          } (err) => {
            successPopup.close;
            this.intercom.showToaster(updated_success, updated_project_deletion_failed_due, TOASTER_TYPES.ERROR);
            let errorDetail = err?.error?.detail||'undefined';
            let title = this.translateService.instant(this.PROJECT_DELETION_FAILED);
            let desc = this.translateService.instant(this.PROJECT_DELETION_FAILED_DUE_TO, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
              desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          }
        })
      } else {
      }
    });

    
  }
   /*
    // jscpd:ignore-end
  */

  onAddProgramClick(project: GetProjectDTO): void {
    const dialogRef = this.dialog.open(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: this.projects, update: false }, // Pass the projects array to the dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // If the result is truthy, you may want to update or perform some action
      }
    });
  }

  redirectToEditProject(id) {
    const reqData = {
      'id': id,
      'previousUrl': 'project'
    };

    this.router.navigate(['/screens/project-management/edit-project'], { queryParams: reqData });
    // this.router.navigate(['/screens/project-management/edit-project'], { state: { id: id } });
  }

  onCreateNewVersionClicked(id) {
    const reqData = {
      'pid': id,
      'previousUrl': 'project'
    };
    this.router.navigate(['/screens/project-management/new-version'], { queryParams: reqData });
  }

  updateProgramMapping(project) {
    const dialogRef = this.dialog.open(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: this.projects, update: true}, // Pass the projects array to the dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // If the result is truthy, you may want to update or perform some action
      }
    });
  }
}
