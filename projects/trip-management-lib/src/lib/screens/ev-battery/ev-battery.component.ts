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
    tabs: ['Data Management', 'Range Prediction']
  };
  activeSlide = 'Data Management';

  breadcrumb = 'Vehicle Management > EV Range Prediction > Data Management';
  pageTitle = 'EV Range Prediction'
  routeSubscribe: Subscription;

  selectedAlgorithm = 'EV_RANGE_PREDICTION';

  constructor(private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.activeSlide = selectedTab;
        this.breadcrumb = 'Vehicle Management > EV Range Prediction > ' + this.activeSlide;
        // this.pageTitle = this.activeSlide;
      }
    })
  }

  navigateToAdd() {
    this.router.navigateByUrl(`screens/trip-mgmt/add-data-sets/${this.selectedAlgorithm}`)
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/trip-mgmt/battery-range-prediction/${event}`]);
  }

}
