import { Router } from '@angular/router';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatHorizontalStepper } from '@angular/material/stepper';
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
  styleUrls: ['./join-program.component.scss']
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

  submitProject() {
    // Simulating a project submission with a delay (replace this with actual submission logic)
    // For example, you might make an API call here
    const dialogRefSuccess = this.dialog.open(PopupComponent, {
      data: {
        title: 'Success',
        description: 'Project Submitted Successfully!',
        progressTitle: '',
        showLoading: false,
      },
    });
    setTimeout(() => {
      dialogRefSuccess.close();
    }, 3000);
  
    setTimeout(() => {
      // Assume the submission is successful
      this.isSubmitted = true;
      this.stepper.next(); // Go to the next step
    }, 2000); // Simulated delay of 2 seconds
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

  onAddProgramClick(){
    const dialogRef = this.dialog.open(ProgramSelectionPopupComponent);
    // dialogRef.afterClosed().subscribe(result => {

    //   console.log('The dialog was closed', result);
    //   // this.intercom.setPersist('customersVal',result);
    //   this.selectedRoles = result;
    //   this.newUserForm.patchValue({ userRoles: result.map(r => r.name).join(', ') });
    // });
  }
}
