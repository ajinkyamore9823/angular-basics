import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { EpsDataService } from '../../service/eps-data.service';
import { DataTransferService } from '../../service/data-transfer.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-electric-power-steering',
  templateUrl: './electric-power-steering.component.html',
  styleUrls: ['./electric-power-steering.component.scss']
})
export class ElectricPowerSteeringComponent implements OnInit {

  dataSetList: any = [];
  vehicleList: any = [];
  datasetId: any;
  selectedBatteryTitle: any;
  selectedVehicleTitle: any;

  tabDataManagement = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DASHBOARD.DATA_MANAGEMENT';
  tabExploratoryAnalysis = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DASHBOARD.EXPLORATORY_ANALYSIS'
  tabModelTraining = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DASHBOARD.MODEL_TRAINING';
  tabPrediction = 'Predictions';
  tabStatus = 'Status';

  mainContentOptions = {
    tabs: [this.tabDataManagement, this.tabExploratoryAnalysis, this.tabModelTraining, this.tabPrediction, this.tabStatus]
  };
  activeSlide = 'DATA_SCIENCE.ELECTRIC_POWER_STEERING.DASHBOARD.DATA_MANAGEMENT';
  breadcrumb = 'Data Science > Electric Power Steering > Data Management';
  pageTitle = 'Electric Power Steering';
  routeSubscribe: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private epsDataService: EpsDataService,
    private dataTransferService: DataTransferService,
    private translateService: TranslateService
  ) { }

  ngOnInit(): void {
    this.getVehicleList()
    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        const tempUpdatedActiveSlide =  this.translateService.instant(selectedTab);
        this.activeSlide = tempUpdatedActiveSlide;
        console.log("this.activeSlide",this.activeSlide);
        this.breadcrumb = 'Data Science > Electric Power Steering > ' + this.activeSlide;
        // this.pageTitle = this.activeSlide;
      }
    })
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/data-science/electric-power-steering/${event}`]);
  }

  navigateToAdd() {
    this.router.navigate([`/screens/data-science/eps-upload-data`]);
  }

  // get all vehicle list for dropdown
  public getVehicleList() {
    this.epsDataService.getAllVehicles().subscribe(
      (response) => {

        if (response.length > 0) {
          response.sort((a, b) => {
            return b['uploadedTime'] > a['uploadedTime'] ? 1 : -1;
          });
        }

        response.forEach(item => {
          this.vehicleList.push({ title: item['title'], dataSetId: item['vehicle_id'] });
        });

        const cachedSelectedDataset = localStorage.getItem('selectedDataset_training_eps');
        if (cachedSelectedDataset) {
          this.datasetId = cachedSelectedDataset;
          const obj = this.vehicleList.find((ele: any) => ele.dataSetId === this.datasetId);
          // this.selectedBatteryTitle = obj?.title;
          this.datasetId = obj?.vehicle_id;
        }
      },
      (error) => {
        console.error('Error fetching vehicle titles:', error);
      }
    );
  }

  datasetChange(event) {
    this.datasetId = event.datasetId;
    this.selectedBatteryTitle = event.selectedBatteryTitle;
  }

  reset() {
    this.dataTransferService.setResetClick();

  }

  submit() {
    this.dataTransferService.setSubmitClick();
  }



}
