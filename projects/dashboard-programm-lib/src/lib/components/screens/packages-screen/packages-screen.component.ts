import { Component, OnInit, Renderer2,Inject,InjectionToken, ViewChild  } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { FileUploadRequestResourceService} from 'api-lib';
import { ErrorHandlingService, IntercomService, PaginationComponent } from 'common-lib';
import * as moment_ from 'moment';
import { TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-packages-screen',
  templateUrl: './packages-screen.component.html',
  styleUrls: ['./packages-screen.component.scss']
})
export class PackagesScreenComponent implements OnInit {
  constructor(
    private router: Router,
    private intercom: IntercomService,
    private renderer: Renderer2,
   public fileUploadRequestService: FileUploadRequestResourceService,
   
  ) { }
  @ViewChild('dgnPagination') elPagination: any
  // displayedColumns: string[] = ['File Name', 'File Size', 'File Type','Created By', ' '];
  moment: any = moment_;
  // dataSource = [];
  // dataSource1 = [];
  // selectedDevice;
  // content;
  // CURR_PAGE = 1;
  // PAGES = 1;
  // PER_PAGE = 10;
  // selectedRow = null;
  // show:number = 0;
  // isCompValid : boolean = true;
  // showC = false;
  // isDesc: boolean = false;
  breadHeight = 0;
  // deviceData: any = [];
  // packageName = '';
  searchQuery: string = '';
  // totalPackage =0;
  // selectedPageSize: number = 10;
  // pageSizeOptions =[
  //   {
  //     value :"5"
  //   },
  //   {
  //     value : "10"
  //   },
  //   {
  //     value :"15"
  //   },
  //   {
  //     value :"20"
  //   },
  //   {
  //     value :"25"
  //   }
  // ];
  totalProjects: number = 0;
  programData: any = {
    "program1": {
      "description": "Description of the program 1",
      "footerText": "Program 1"
    },
    "program2": {
      "description": "Description of the program 2",
      "footerText": "Program 2"
    },
    "program3": {
      "description": "Description of the program 3",
      "footerText": "Program 3"
    },
    "program4": {
      "description": "Description of the program 4",
      "footerText": "Program 4"
    },
  };


  ngOnInit(): void {
    // this.intercom.setSelectedModule('binary-mgmt');
    // this.breadHeight = this.intercom.getPersist('breadHeight');
    
  }

  applySearch() {}

  handleCardClick(programName: string) {
    this.router.navigateByUrl('/screens/dashboard-programm/join');

  }

  createProject() {
    this.router.navigateByUrl('/screens/dashboard-programm/project-create');
  }
 
}
