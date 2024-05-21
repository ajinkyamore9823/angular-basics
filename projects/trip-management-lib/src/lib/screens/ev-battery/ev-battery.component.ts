import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-ev-battery',
  templateUrl: './ev-battery.component.html',
  styleUrls: ['./ev-battery.component.scss']
})
export class EvBatteryComponent implements OnInit {

  mainContentOptions = {
    tabs: ['DATA_SCIENCE.EV_RANGE_PREDECTION.DASHBOARD.DATA_MANAGEMENT', 'DATA_SCIENCE.EV_RANGE_PREDECTION.DASHBOARD.RANGE_PREDICTION']
  };
  activeSlide = 'Data Management';

  breadcrumb = 'Data Science > EV Range Prediction > Data Management';
  pageTitle = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DASHBOARD.RANGE_PREDICTION'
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
