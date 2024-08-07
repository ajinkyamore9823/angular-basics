import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatHorizontalStepper, MatStepper } from '@angular/material/stepper';
import * as moment from 'moment';
import { HttpClient } from '@angular/common/http';
import { GetAllProjectDataDTO, PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { GetProjectDTO } from 'api-lib/model/getProjectDTO';
import { GetProgramDTO } from 'api-lib/model/getProgramDTO';
import { ProgramSelectionPopupComponent } from '../../popups/program-selection-popup/program-selection-popup.component';
import { SubmitPopupComponent } from '../../popups/submit-popup/submit-popup.component';
import { BinaryFileDetailsDTO } from 'api-lib/model/binaryFileDetailsDTO';
import { LocalStorageService } from 'common-lib';
import { UploadPopupComponent } from '../../popups/upload-popup/upload-popup.component';
import { UploadSuccessComponent } from '../../popups/upload-success/upload-success.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})

export class ProjectsComponent implements OnInit {

  PLEASE_WAIT = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PLEASE_WAIT';
  PROJECT_DELETION_IN_PROGRESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PROJECT_DELETION_IN_PROGRESS';
  SUCCESS = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.SUCCESS';
  PROJECT_DELETED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PROJECT_DELETED';
  PROJECT_DELETION_FAILED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PROJECT_DELETION_FAILED';
  FAILED_DUE_TO = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.FAILED_DUE_TO';
  ACCESS_DENIED = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.ACCESS_DENIED';
  NOT_HAVE_PERMISSION = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.NOT_HAVE_PERMISSION';
  CONFIRM_DELETION_DESC = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.CONFIRM_DELETION_DESC';

  totalProjects: number;
  projects: GetAllProjectDataDTO[] = [];

  constructor(private dialog: MatDialog, public projectResourceService: ProjectDataResourceService,
    private intercom: IntercomService,
    public programResourceService: ProgramDataResourceService, private router: Router,
    private httpClient: HttpClient,
    private route: ActivatedRoute , // Add ActivatedRoute
    private localStorageService: LocalStorageService,
    private translateService: TranslateService

  ) { }

  @ViewChild('stepper') stepper: MatHorizontalStepper;

  searchQuery: string = '';
  view: any[] = [450, 200];
  single1: any[] = [];
  single2: any[] = [];
  single3: any[] = [];
  rows = [];
  rows1 = [];
  paginatedRows: any[] = [];
  selectedPageSize: number = 10; 
  CURR_PAGE: number = 1; 
  designatedTotal: number;
  Connlabel = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.APPROVED';
  Faultlabel = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.REJECTED';
  Opelabel = 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.CREATE_PROGRAM.SUBMITTED';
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
  programId: number;
  programName: String;
  public data: any;
  isSubmitted: boolean = false;
  selectedProject: GetProjectDTO;
  mappedProgramName: string = '';
  // projectStepCompletedMap: Map<number, boolean> = new Map<number, boolean>();
  selectedStepIndex = -1;
  loggedUser: any;
  originalPrograms: Array<GetProgramDTO> = [];
  currentPage: number = 1;
  pageSize: number = 15;
  PAGES: number;
  PER_PAGE: number = 15;
  totalPrograms: number;


 /*
    // jscpd:ignore-start
*/
  ngOnInit(): void {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.loggedUser = JSON.parse(this.localStorageService.getItem('userData'));
    }
    this.route.queryParams.subscribe(params => {
      this.data = { ...params };
      
      this.programId = this.data.programId;
      this.programName = this.data.programName;

      if (this.programId) {
        // Fetch projects based on the selected program's ID
        this.fetchProjectsByProgram(this.programId);
        this.fetchPrograms();
        this.fetchData(this.programId);
      } else {
        
      }
    });
  }
  /*
    // jscpd:ignore-end
  */

  fetchData(programId: number) {
    // Make API call to your backend with the program ID to get data for the pie charts
    this.projectResourceService.getProjectStatusByProgramIdUsingGET(programId).subscribe(data => {
      // Update your chart data based on the response from the backend
      this.single1 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.approvedProject }];
      this.single2 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.rejectedProject }];
      this.single3 = data === null ? [{ name: '', value: 0 }] : [{ name: '', value: data.submittedProject }];

      // Update other properties if needed
      this.designatedTotal = data === null ? 1 : data.totalProject;
    });
  }

  fetchProjectsByProgram(programId: number): void {
    this.rows = [];
    this.paginatedRows = [];
    this.rows1 = [];
    this.projectResourceService.getAllProjectByProgramIdUsingGET(programId).subscribe(
      (data: any) => {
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

        this.totalProjects = data.totalElements;
        // Update the projects array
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
        this.totalProjects = 0;
      }
    );
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  calculatePages() {
    this.PAGES = Math.ceil(this.rows1.length / this.selectedPageSize);
  }

  getVersion(project: any): string {
    // Assuming there is at least one binary file in the array
    const firstBinaryFile = project.binaryFile[0];
    return firstBinaryFile ? firstBinaryFile.version : 'Version not available';
  }


  fetchPrograms() {
    if (!this.loggedUser) {
      console.error('Logged user is undefined or null.');
      return;
    }
  
    const userId = this.loggedUser.id;

    this.programResourceService
      .getAllProgramByUserMappingUsingGET(true, userId, this.currentPage - 1, this.pageSize)
      .subscribe(
        (pageOfPrograms: PageOfGetProgramDTO) => {
          this.totalPrograms = pageOfPrograms.totalElements;
          this.programs = pageOfPrograms.content;
          console.log("programs",this.programs);
          this.originalPrograms = pageOfPrograms.content;

          // Calculate the total number of pages dynamically
          this.PAGES = Math.ceil(this.totalPrograms / this.pageSize);
          // const isLastPage = this.currentPage === this.PAGES;
          // this.showBackCard = this.programs.length > 0;

        },
        (error) => {
          console.error('Error fetching programs:', error);
        }
      );
  }



  // getVersion(project: BinaryFileDetailsDTO): string | undefined {
  //   return project.version;
  // }

 /*
    // jscpd:ignore-start
  */
  hasPrograms(project: GetAllProjectDataDTO): boolean {
    return project.programs && project.programs.length > 0;
  }

  getProgramName(project: GetAllProjectDataDTO): string {
    return this.hasPrograms(project) ? project.programs[0].name : '';
  }

  applySearch() { }

  createProject() {
    const reqData = {
      'previousUrl': 'program',
      'programId': this.programId,
      'programName': this.programName
    };
    this.router.navigate(['/screens/project-management/create-project'], { queryParams: reqData });

  }
   /*
    // jscpd:ignore-end
  */

  // createProject(){
  //   const successDialogRef = this.dialog.open(UploadSuccessComponent, {
  //     data: {
        
  //     },
  //   });

  //   // setTimeout(() => {
  //   //   successDialogRef.close();
  //   // }, 3000);
  // }

  submitProject(project: GetAllProjectDataDTO, programId: number): void {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.SUBMITTING',
        description: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.WAIT_WHILE_SUBMIT',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      },
    });

    // Simulate API call (replace this with your actual submission logic)
    this.projectResourceService.updateProjectStatusUsingPUT(project.id).subscribe(
      (response) => {
        // Successful submission
        dialogRef.close();

        const successDialogRef = this.dialog.open(SubmitPopupComponent, {
          data: {
            title: 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.SUCCESS',
            description: response.successMessage || 'INFOTAINMENT_MANAGEMENT.PROGRAM_MANAGEMENT.PROJECTS.PROJECT_SUBMITTED_SUCCESS',
            progressTitle: '',
            showLoading: false,
          },
        });

        setTimeout(() => {
          successDialogRef.close();
        }, 3000);

        this.fetchProjectsByProgram(programId);
        this.fetchData(programId);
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
  }





/*
    // jscpd:ignore-start
  */
  onDeleteClick(project: any) {
    const updated_please_wait = this.translateService.instant(this.PLEASE_WAIT);
    const updated_project_deletion_in_progress = this.translateService.instant(this.PROJECT_DELETION_IN_PROGRESS);
    const updated_success = this.translateService.instant(this.SUCCESS);
    const updated_project_deleted = this.translateService.instant(this.PROJECT_DELETED);
  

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
        this.intercom.showToaster(updated_please_wait, updated_project_deletion_in_progress, TOASTER_TYPES.LOADING, 20);
  
        this.projectResourceService.deleteProjectFileUsingDELETE(project.id).subscribe(
          (resp: any) => {
            if (resp) {
              // Project deleted successfully
              let successMessage = resp.message ? resp.message : updated_project_deleted;
              this.intercom.showToaster(updated_success, successMessage, TOASTER_TYPES.SUCCESS);
  
              // Remove the deleted project from the array
              const index = this.projects.findIndex(p => p.id === project.id);
              if (index !== -1) {
                this.projects.splice(index, 1);
              }
  
              // Update pagination
              this.rows = [...this.projects];
              this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize);
              this.PAGES = this.paginatedRows.length;
              this.CURR_PAGE = 1;
            }
          },
          
          (err) => {
            let errorDetail = err?.error?.detail||'undefined';
            let title = this.translateService.instant(this.PROJECT_DELETION_FAILED);
            let desc = this.translateService.instant(this.FAILED_DUE_TO, { errorDetail });
            if (err.status === 403) {
              title = this.translateService.instant(this.ACCESS_DENIED);
          desc = this.translateService.instant(this.NOT_HAVE_PERMISSION);
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          }
      );

      } else {
        console.log("Deletion canceled");
      }
    });
  }
   /*
       // jscpd:ignore-end
      */

  onAddProgramClick(project: GetProjectDTO): void {
    const dialogRef = this.dialog.open(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: this.projects }, // Pass the projects array to the dialog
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
      'previousUrl': 'program',
      'programId': this.programId,
      'programName': this.programName
    };

    this.router.navigate(['/screens/project-management/edit-project'], { queryParams: reqData });
  }

  /*
    // jscpd:ignore-start
 */
  onCreateNewVersionClicked(id) {
      const reqData = {
        'pid': id,
        'previousUrl': 'program',
        'programId': this.programId,
        'programName': this.programName
      };
    this.router.navigate(['/screens/project-management/new-version'], { queryParams: reqData });
  }

  updateProgramMapping(project) {
    const dialogRef = this.dialog.open(ProgramSelectionPopupComponent, {
      data: { selectedProject: project, projects: this.projects, update: true},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.fetchData(this.programId);
        this.fetchProjectsByProgram(this.programId);
      }
    });
  }
  /*
    // jscpd:ignore-end
  */

  createNewProgramTool(){
    const reqData = {
      'previousUrl': 'program',
      'programId': this.programId,
      'programName': this.programName
    };
    this.router.navigate(['/screens/program-management/create-program-tool'], { queryParams: reqData });
  }

  createNewDocument(){
    const reqData = {
      'previousUrl': 'program',
      'programId': this.programId,
      'programName': this.programName
    };
    this.router.navigate(['/screens/program-management/program-documentation'], { queryParams: reqData });
  }

  onProgramClick(program: GetProgramDTO) {
    const reqData = {
      'programId': program.id,
      'programName': program.name
    };
    this.router.navigate(['/screens/program-management/projects'], { queryParams: reqData });
  }
}

