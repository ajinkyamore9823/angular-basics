import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-vehicle-component-main-page',
  templateUrl: './vehicle-component-main-page.component.html',
  styleUrls: ['./vehicle-component-main-page.component.scss']
})
export class VehicleComponentMainPageComponent implements OnInit {
  pageTitle = 'Vehicle Monitoring';
  breadcrumb = 'Vehicle Monitoring > summary > Component List > Tire';
  mainContentOptions = {
    tabs: ['Tire']
  };
  tireComponentEnum = 'Tire';
  liionBatteryComponentEnum = 'Lithium Ion Battery';
  engineOilGasolineComponentEnum = 'Engine Oil Gasoline';
  engineOilDieselComponentEnum = 'Engine Oil Diesel';
  selectedVehicleComponent;

  selectedVehicleId: any;
  modelName: any;
  fleetId: any;
  searchTextVin: any;
  selectedCustomerSubscription: Subscription;


  constructor(private activatedRoute: ActivatedRoute,
    private intercom: IntercomService,
    private router: Router
  ) { }

  ngOnInit() {

    this.activatedRoute.queryParamMap.subscribe((params: any) => {
      this.selectedVehicleId = params.get('vehicleId');
      this.modelName = params.get('model');
      this.fleetId = params.get('fleetId');
      this.searchTextVin = params.get('searchVin');
      this.selectedVehicleComponent = params.get('selectedRulComponent');
      console.log('this.selectedVehicleComponent',this.selectedVehicleComponent);
      

      this.mainContentOptions = {
        tabs: [this.selectedVehicleComponent]
      };
      this.breadcrumb = `Vehicle Monitoring > summary > Component List > ${this.selectedVehicleComponent}`;

      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        if (data && data?.customerId) {

        }
      });
    });

  }


  onBackBtnClick() {
    this.router.navigate(['/screens/vehicle-mgmt/vehicle-monitoring/comp-list'], {
      queryParams: {
        vehicleId: this.selectedVehicleId,
        model: this.modelName,
        fleetId: this.fleetId,
        searchVin: this.searchTextVin
      }
    });
  }


}
