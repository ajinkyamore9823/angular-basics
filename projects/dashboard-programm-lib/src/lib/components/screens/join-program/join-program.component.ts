import { Router } from '@angular/router';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatHorizontalStepper, MatStepper } from '@angular/material/stepper';
import { PopupComponent } from 'common-lib';
import * as moment from 'moment';
import { DeletePopupComponent } from '../delete-popup/delete-popup.component';
import { GetAllProjectDataDTO, PageOfGetProgramDTO, PageOfGetProjectDTO, ProgramDataResourceService, ProjectDataResourceService } from 'api-lib';
import { GetProjectDTO } from 'api-lib/model/getProjectDTO';
import { GetProgramDTO } from 'api-lib/model/getProgramDTO';
import { ProgramSelectionPopupComponent } from '../../popups/program-selection-popup/program-selection-popup.component';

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
  selector: 'lib-join-program',
  templateUrl: './join-program.component.html',
  styleUrls: ['./join-program.component.scss'],
})
export class JoinProgramComponent implements OnInit {
  totalProjects: number;
  projects: GetAllProjectDataDTO[] = [];

  constructor(private dialog: MatDialog,   public projectResourceService : ProjectDataResourceService,
    public programResourceService : ProgramDataResourceService, private router: Router

    ) { }

  @ViewChild('stepper') stepper: MatHorizontalStepper;

  searchQuery: string = '';
  view: any[] = [450,200];
  single1: any[] = [];
  single2: any[] = [];
  single3: any[] = [];
  
  designatedTotal: number;
  Connlabel = 'Approved';
  Faultlabel = 'Rejected';
  Opelabel = 'In Progress';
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


  isSubmitted: boolean = false;
  selectedProject: GetProjectDTO;
  mappedProgramName: string = '';
  // projectStepCompletedMap: Map<number, boolean> = new Map<number, boolean>();
  selectedStepIndex = -1;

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
      this.single1 = [{ name: '', value: data.approvedProject }];
      this.single2 = [{ name: '', value: data.rejectedProject }];
      this.single3 = [{ name: '', value: data.inProgressProject }];

      // Update other properties if needed
      this.designatedTotal = data.totalProject;
    });
  }

  fetchTotalProjects() {
    this.projectResourceService.getAllProjectUsingGET().subscribe(
      (pageOfProjects: PageOfGetProjectDTO) => {
        this.totalProjects = pageOfProjects.numberOfElements;
        console.log("total projects", this.totalProjects);
      },
      (error) => {
        console.error('Error fetching total projects:', error);
      }
    );
  }

  fetchProjects(): void {
    this.projectResourceService.getAllProjectDataUsingGET().subscribe(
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
  
        console.log('Projects after update:', data.content);
  
        this.projects = data.content || [];
      },
      (error: any) => {
        console.error('Error fetching projects:', error);
      }
    );
  }
  
  fetchPrograms() {
    this.programResourceService.getAllProgramUsingGET().subscribe(
      (pageOfPrograms: PageOfGetProgramDTO) => {
        this.programs = pageOfPrograms.content;
        console.log('Fetched Programs:', this.programs); // Add this line for debugging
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
    this.router.navigateByUrl('/screens/dashboard-programm/project-create');
  }
  

  submitProject(project: GetAllProjectDataDTO): void {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        title: 'Submitting...',
        description: 'Please wait while the project is being submitted.',
        showLoading: true,
      },
    });
  
    // Simulate API call (replace this with your actual submission logic)
    this.projectResourceService.updateProjectStatusUsingPUT(project.id).subscribe(
      (response) => {
        // Successful submission
        dialogRef.close();
  
        const successDialogRef = this.dialog.open(PopupComponent, {
          data: {
            title: 'Success',
            description: response.successMessage || 'Project Submitted Successfully!',
            progressTitle: '',
            showLoading: false,
          },
        });
  
        setTimeout(() => {
          successDialogRef.close();
  
          // // Update the project status
          // project.status = 'SUBMITTED';
  
          // // Set the completion state on the stepper steps
          // this.stepper.steps.toArray().forEach((step, index) => {
          //   step.completed = index < 1; // Mark the first step as completed
          // });
  
          // this.stepper.selectedIndex = 1; // Move to the second step
        }, 3000); 

      this.fetchProjects();
      },
      (error) => {
        // Handle error
        dialogRef.close();
  
        const errorDialogRef = this.dialog.open(PopupComponent, {
          data: {
            title: 'Error',
            description: 'Failed to submit the project. Please try again.',
            progressTitle: '',
            showLoading: false,
          },
        });
      }
    );
  }
  
  
  
  
  
  
  onDeleteClick() {
    const dialogRef = this.dialog.open(DeletePopupComponent, {
      data: {
        //...this.createCampaignData,
      }
    });
    setTimeout(() => {
      dialogRef.close();
    }, 2000);
    // dialogRef.afterClosed().subscribe(d => {
    // });

    
  }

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

 

}
