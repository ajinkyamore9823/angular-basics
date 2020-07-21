import { Component, OnInit } from '@angular/core';
import { AccordionConfig } from 'ngx-bootstrap/accordion';
import * as Atlas from 'azure-maps-control';
import { CryptoServiceService } from 'common-lib';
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
export class VehicleActivityComponent implements OnInit {
  map: Atlas.Map;
  mapKey: string;
  mapCenter: [];

  constructor(private cryptoService: CryptoServiceService) {
    this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
    this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
   }

  ngOnInit() {
    this.loadMap();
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
}
