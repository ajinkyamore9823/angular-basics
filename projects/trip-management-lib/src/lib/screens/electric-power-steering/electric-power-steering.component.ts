import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BatteryRangeControllerService } from 'api-lib';
import { EpsDataService } from '../../service/eps-data.service';
import { DataTransferService } from '../../service/data-transfer.service';

@Component({
  selector: 'lib-electric-power-steering',
  templateUrl: './electric-power-steering.component.html',
  styleUrls: ['./electric-power-steering.component.scss']
})
export class ElectricPowerSteeringComponent implements OnInit {

  selectedAlgorithm: any = 'LI_ION_BATTERY';

  dataSetList: any = [];
  vehicleList: any = [];
  datasetId: any;
  selectedBatteryTitle: any;
  selectedVehicleTitle: any;

  tabDataManagement = 'Data Management';
  tabExploratoryAnalysis = 'Exploratory Analysis'
  tabModelTraining = 'Model Training';
  tabPrediction = 'Predictions'
  tabStatus = 'Status';

  mainContentOptions = {
    tabs: [this.tabDataManagement,this.tabExploratoryAnalysis, this.tabModelTraining, this.tabPrediction, this.tabStatus]
  };
  activeSlide = 'Data Management';
  breadcrumb = 'Vehicle Management > Electric Power Steering > Data Management';
  pageTitle = 'Data Management'
  routeSubscribe: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private epsDataService: EpsDataService,
    private dataTransferService: DataTransferService,
  ) { }

  ngOnInit(): void {
    this.getVehicleList()
    // this.getDataSets();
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
    this.router.navigate([`/screens/trip-mgmt/eps-upload-data`]);
    // this.router.navigateByUrl(`screens/trip-mgmt/eps-upload-data}`)
  }

  // To-DO Remove
  getDataSets() {
    this.batteryRangeControllerService.getAllDataSetsUsingGET(this.selectedAlgorithm).subscribe((response: any) => {
      if (response.content.length > 0) {
        response.content.sort((a, b) => {
          return b.dateCreated > a.dateCreated ? 1 : -1;
        });
      }
      this.dataSetList = response.content;

      const cachedSelectedDataset = localStorage.getItem('selectedDataset_training_eps');
      if (cachedSelectedDataset) {
        this.datasetId = cachedSelectedDataset;
        const obj = this.dataSetList.find((ele: any) => ele.dataSetId === this.datasetId)
        this.selectedBatteryTitle = obj.title
      }
    });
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
          this.vehicleList.push({ title: item['title'], dataSetId: item['title'] });
        });

        const cachedSelectedDataset = localStorage.getItem('selectedDataset_training_eps');
        if (cachedSelectedDataset) {
          this.datasetId = cachedSelectedDataset;
          const obj = this.vehicleList.find((ele: any) => ele.dataSetId === this.datasetId);
          this.selectedBatteryTitle = obj?.title;
        }
      },
      (error) => {
        console.error('Error fetching vehicle titles:', error);
      }
    );
  }

  datasetChange(event) {
    console.log('event',event);
    this.datasetId = event.datasetId;
    this.selectedVehicleTitle = event.selectedBatteryTitle;
  }

  reset() {
    this.dataTransferService.setResetClick();

  }

  submit() {
    this.dataTransferService.setSubmitClick();
  }



}
