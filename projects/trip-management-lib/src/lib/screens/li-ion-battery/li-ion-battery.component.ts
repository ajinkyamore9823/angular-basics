import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { Subscription } from 'rxjs';
import { DataTransferService } from '../../service/data-transfer.service';

@Component({
  selector: 'lib-li-ion-battery',
  templateUrl: './li-ion-battery.component.html',
  styleUrls: ['./li-ion-battery.component.scss']
})
export class LiIonBatteryComponent implements OnInit {

  selectedAlgorithm: any = 'LI_ION_BATTERY';

  dataSetList: any = [];
  datasetId: any;
  selectedBatteryTitle: any;

  tabDataManagement = 'DATA_SCIENCE.LI_ION_BATTERY.DATA_MANAGEMENT';
  tabModelTraining = 'DATA_SCIENCE.LI_ION_BATTERY.MODEL_TRAINING';
  tabModelList = 'DATA_SCIENCE.LI_ION_BATTERY.PREDICTION';
  tabStatus = 'DATA_SCIENCE.LI_ION_BATTERY.STATUS';


  mainContentOptions = {
    tabs: [this.tabDataManagement, this.tabModelTraining, this.tabModelList, this.tabStatus]
  };
  activeSlide = this.tabDataManagement;
  breadcrumb = 'Data Science > Li-ion Battery > Data Management';
  pageTitle = 'DATA_SCIENCE.LI_ION_BATTERY.LI_ION_BATTERY';
  routeSubscribe: Subscription;

  constructor(private route: ActivatedRoute,
    private dataTransferService: DataTransferService,
    private router: Router,
    private batteryRangeControllerService: BatteryRangeControllerService) { }


  ngOnInit(): void {
    this.getDataSets();
    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.activeSlide = selectedTab;
        this.setBreadCrumb(selectedTab);
      }
    });

  }

  setBreadCrumb(selectedTab){
    if (selectedTab) {
      switch (selectedTab) {
        case this.tabDataManagement:
          this.breadcrumb = 'Data Science > Li-ion Battery > Data Management';
          return;

        case this.tabModelTraining:
          this.breadcrumb = 'Data Science > Li-ion Battery > Model Training';
          return;

        case this.tabModelList:
          this.breadcrumb = 'Data Science > Li-ion Battery > Predictions';
          return;

        case this.tabStatus:
          this.breadcrumb = 'Data Science > Li-ion Battery > Status';
          return;
      }
    }
  }

  navigateToAdd() {
    this.router.navigateByUrl(`screens/data-science/add-data-sets/${this.selectedAlgorithm}`);
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/data-science/li-ion-battery/${event}`]);
  }

  /*
    // jscpd:ignore-start
  */
  getDataSets() {

    this.batteryRangeControllerService.getAllDataSetsUsingGET(this.selectedAlgorithm).subscribe((response: any) => {
      if (response.content.length > 0) {
        response.content.sort((a, b) => {
          return b.dateCreated > a.dateCreated ? 1 : -1;
        });
      }
      this.dataSetList = response.content;

      const cachedSelectedDataset = localStorage.getItem('selectedDataset_training');
      if (cachedSelectedDataset) {
        this.datasetId = cachedSelectedDataset;
        const obj = this.dataSetList.find((ele: any) => ele.dataSetId === this.datasetId)
        this.selectedBatteryTitle = obj.title;
      }
    });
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


/*
    // jscpd:ignore-end
  */
}
