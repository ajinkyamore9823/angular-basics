import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-electric-power-steering',
  templateUrl: './electric-power-steering.component.html',
  styleUrls: ['./electric-power-steering.component.scss']
})
export class ElectricPowerSteeringComponent implements OnInit {


  dataSetList: any = [];
  datasetId: any;
  selectedBatteryTitle: any;

  tabDataManagement = 'Data Management';
  tabExploratoryAnalysis = 'Exploratory Analysis'
  tabModelTraining = 'Model Training';
  tabModelList = 'Predictions'
  tabStatus = 'Status';

  mainContentOptions = {
    tabs: [this.tabDataManagement,this.tabExploratoryAnalysis, this.tabModelTraining, this.tabModelList, this.tabStatus]
  };
  activeSlide = 'Data Management';
  breadcrumb = 'Vehicle Management > Electric Power Steering > Data Management';
  pageTitle = 'Data Management'
  routeSubscribe: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {

    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.activeSlide = selectedTab;
        this.breadcrumb = 'Vehicle Management > Electric Power Steering > ' + this.activeSlide;
        this.pageTitle = this.activeSlide;
      }
    })
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/trip-mgmt/electric-power-steering/${event}`]);
  }

  navigateToAdd() {
    this.router.navigateByUrl(`screens/trip-mgmt/eps-upload-data`)
  }

  getDataSets() {
  }

  datasetChange(event) {
    this.datasetId = event.datasetId;
    this.selectedBatteryTitle = event.selectedBatteryTitle;
  }

  reset() {
    // this.dataTransferService.setResetClick();

  }

  submit() {
    // this.dataTransferService.setSubmitClick();
  }



}
