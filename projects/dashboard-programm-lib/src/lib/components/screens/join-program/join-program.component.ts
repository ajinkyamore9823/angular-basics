import { Router } from '@angular/router';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatHorizontalStepper } from '@angular/material/stepper';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import * as moment from 'moment';
import { HttpClient } from '@angular/common/http';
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
    private intercom: IntercomService,
    public programResourceService : ProgramDataResourceService, private router: Router,
    private httpClient: HttpClient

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

  onDeleteClick(project) {
    const successPopup = this.dialog.open(PopupComponent, {
      data: {
        title: "Confirm Project Deletion",
        description: 'Do you want to proceed with deletion of Project: ' + project.name + ' ?',
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true
      },
      disableClose: true
    });
    successPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.intercom.showToaster('Please wait', `Project deletion in progress !`, TOASTER_TYPES.LOADING, 20);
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
            //     console.log("response data is coming from cloud....for delete.... file",data);
                
            //   },
            //   (error => {
            //     this.intercom.showToaster('Failed to delete project files', 'It was not possible to delete this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
            //   })
            // );
            let successMessage = resp.message ? resp.message : 'Project deleted successfully !';
            this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
            this.fetchProjects();
          } (err) => {
            let title = 'Project Deletion Failed';
            let desc = `Project deletion failed due to "${err?.error?.detail}"`;
            if (err.status === 403) {
              title = "Access Denied"
              desc = "Your current role doesn’t have permission to perform the respective action please contact the administrator"
            }
            this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
          }
        })
      } else {
        console.log("failure");
      }
    });

    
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

  redirectToEditProject(id) {
    this.router.navigate(['/screens/dashboard-programm/project-edit'], { state: { id: id } });
  }
}
