import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-ev-battery',
  templateUrl: './ev-battery.component.html',
  styleUrls: ['./ev-battery.component.scss']
})
export class EvBatteryComponent implements OnInit {

  DATA_MANAGEMENT = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATA_MANAGEMENT';
  RANGE_PREDECTION = 'DATA_SCIENCE.EV_RANGE_PREDECTION.RANGE_PREDECTION';

  mainContentOptions = {
    tabs: [this.DATA_MANAGEMENT, this.RANGE_PREDECTION]
  };
  activeSlide = this.DATA_MANAGEMENT;

  breadcrumb = 'DATA_SCIENCE.EV_RANGE_PREDECTION.BREADCRUMB';
  pageTitle = 'DATA_SCIENCE.EV_RANGE_PREDECTION.EV_RANGE_PREDECTION_TITLE'
  routeSubscribe: Subscription;

  selectedAlgorithm = 'EV_RANGE_PREDICTION';

  constructor(private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.activeSlide = selectedTab;
        this.breadcrumb = 'Data Science > EV Range Prediction > ' + this.activeSlide;
        // this.pageTitle = this.activeSlide;
      }
    })
  }

  navigateToAdd() {
    this.router.navigateByUrl(`screens/data-science/add-data-sets/${this.selectedAlgorithm}`)
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/data-science/battery-range-prediction/${event}`]);
  }

}
