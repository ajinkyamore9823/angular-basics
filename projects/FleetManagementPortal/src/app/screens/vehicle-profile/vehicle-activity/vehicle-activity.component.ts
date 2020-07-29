import { Component, OnInit, OnDestroy } from '@angular/core';
import { AccordionConfig } from 'ngx-bootstrap/accordion';
import * as Atlas from 'azure-maps-control';
import { CryptoServiceService, ErrorHandlingService } from 'common-lib';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ActivityInfoResourceService } from 'api-lib';
declare let FullscreenControl;

export function getAccordionConfig(): AccordionConfig {
  return Object.assign(new AccordionConfig(), { closeOthers: true, isAnimated: true });
}

@Component({
  selector: 'app-vehicle-activity',
  templateUrl: './vehicle-activity.component.html',
  styleUrls: ['./vehicle-activity.component.scss'],
  providers: [{ provide: AccordionConfig, useFactory: getAccordionConfig }]
})
export class VehicleActivityComponent implements OnInit, OnDestroy {
  map: Atlas.Map;
  mapKey: string;
  mapCenter: [];
  vehicleId: string;
  vehicleType: string;
  vehicleVin: string;
  vehicleRegNumber: string;
  vehicleActivitySubscription: Subscription;
  activityResponse = [];

  constructor(private cryptoService: CryptoServiceService, private activatedRoute: ActivatedRoute,
              private activityInfoResourceService: ActivityInfoResourceService, private errorHandlingService: ErrorHandlingService) {
    this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
    this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
   }

  ngOnInit() {
    this.loadMap();
    this.activatedRoute.queryParams.subscribe(params => {
      this.vehicleId = params.vehicleId;
      this.vehicleType = params.vehicleType;
      this.vehicleVin = params.vinNo;
      this.vehicleRegNumber = params.regNo;
      this.getActivityDetailsByVehicleId(this.vehicleId);
    });
  }

  getActivityDetailsByVehicleId(vehicleId) {
    this.vehicleActivitySubscription = this.activityInfoResourceService.getActivityInfoUsingGET(vehicleId).subscribe((response) => {
        console.log(response);
        this.activityResponse = response;
    }, (error) => {
      console.log(error);
      this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
    });
  }

  loadMap() {
    this.map = new Atlas.Map('myMap', {
      center: this.mapCenter,
      zoom: 3,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: this.mapKey
      }
    });
    this.map.events.add('ready', () => {
      this.onResized({});
    });
    this.map.events.add('load', () => {
      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });
    });
  }

  onResized(event) {
    this.map.resize();
  }

  ngOnDestroy() {
    if (this.vehicleActivitySubscription) {
      this.vehicleActivitySubscription.unsubscribe();
    }
  }
}
