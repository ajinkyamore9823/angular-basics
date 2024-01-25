import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';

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

  constructor(private router: Router) { }
  searchQuery: string = '';
  // loggedinName: any;
  // totalDevice = '';
  // deviceTypeOptions: object[] = [];
  // hardwareComponentsOptions: object[] = [];
  // deviceType: any = false;
  // selectedCustomer;

  // // element for pie graph 1
  // single1: any[];
  // view: any[] = [200, 200];
  // colorScheme1 = {
  //   domain: ['#76E9A1']
  // };
  // designatedTotal = 0;
  // Connlabel = 'Connected';

  // // element for pie graph 2
  // single2: any[];

  // colorScheme2 = {
  //   domain: ['#F67570']
  // };

  // Faultlabel = 'Faulty';

  // // element for pie graph 3
  // single3: any[];
  // colorScheme3 = {
  //   domain: ['#FFD38B']
  // };

  // Opelabel = 'In Operation';
  // // element for stacked graph
  // multi: any[];
  // views: any[] = [450, 210];

  // // options
  // showXAxis = true;
  // showYAxis = true;
  // gradient = false;
  // showLegend = true;
  // animations = true;
  // colorScheme = {
  //   domain: ['#6672FB', '#F8B849', '#E1E1E1'],
  // };

  // isAdmin = false;
  // activeDeviceType;
  // showMenu = false;
  // showC = false;

  // view: any[] = [400, 400];
  // Connlabel = 'Connected';
  // designatedTotal: number = 800;
  // colorScheme1 = {
  //   domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA']
  // };
  // single1 = [
  //   {
  //     'name': 'Data 1',
  //     'value': 500
  //   },
  //   {
  //     'name': 'Data 2',
  //     'value': 300
  //   },
  //   {
  //     'name': 'Data 3',
  //     'value': 200
  //   },
  // ];
  totalProjects: number = 42;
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
  programData: any = {
    "program1": "Program 1",
    "program2": "Program 2"
  };

  ngOnInit(): void {
    
  }

  applySearch() {}

  createProject() {
    this.router.navigateByUrl('/screens/dashboard-programm/project-create');
  }

}
