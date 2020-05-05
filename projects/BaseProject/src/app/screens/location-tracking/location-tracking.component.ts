import { Component, OnInit } from '@angular/core';
import * as atlas from 'azure-maps-control';
import { ActivatedRoute } from '@angular/router';
import { TrackingService, VehicleIdFromDeviceId } from 'api-lib';

@Component({
  selector: 'app-location-tracking',
  templateUrl: './location-tracking.component.html',
  styleUrls: ['./location-tracking.component.scss']
})
export class LocationTrackingComponent implements OnInit {

  public mapReady = false;
  lat: number;
  lng: number;
  selectedVehicleIds: any;
  map: atlas.Map;
  trackingResponse: any;
  marker: atlas.HtmlMarker;

  constructor(private activatedRoute: ActivatedRoute, private trackingService: TrackingService) { }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(params => {
      console.log("params", params);
      this.selectedVehicleIds = params.vehicleId;
      console.log('selected vehicle', this.selectedVehicleIds);
    });
    this.lat = 21.1451;
    this.lng = 79.0881;
    this.map = new atlas.Map('myMap', {
      center: [79.088, 21.145],
      zoom: 12,
      language: 'en-US',
      view: 'Auto',
      // renderWorldCopies: false,
      // keyboardInteraction: true,
      // showFeedbackLink: false,
      // autoResize: true,
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });

    // Wait until the map resources are ready.
    this.map.events.add('ready', () => {
      console.log('mapo ready');
      this.mapReady = true;

    });
    this.map.events.add('load', () => {
      console.log('mapo loaD');

      // Add Map type toolbar on map
      this.map.controls.add(new atlas.control.StyleControl({
        mapStyles: ['road', 'night', 'road_shaded_relief', 'satellite', 'satellite_road_labels'],
        layout: 'list',
        style: atlas.ControlStyle.auto
      }), {
        position: atlas.ControlPosition.TopLeft
      });

      // Construct a zoom control and add it to the map.
      this.map.controls.add(new atlas.control.ZoomControl(), {
        position: atlas.ControlPosition.BottomLeft
      });

      this.addMarker();

    });
  }

  addMarker() {
    this.getTrackingResponse().subscribe(response => {
      console.log('response', response);
      this.trackingResponse = response;

      this.updateMapCenter();

      this.marker = new atlas.HtmlMarker({
        htmlContent: '<image src="assets/img/icon/truck-icon-red.png" style="width:20px; transform: rotate(90deg);"/>',
        color: 'Purple',
        text: '2',
        position: [this.lng, this.lat],
        popup: new atlas.Popup({
          content: '<div style="padding:10px"><b>Vehicle No.:</b> KAZ-813</div>',
          pixelOffset: [0, -30]
        })
      });

      // Create a HTML marker and add it to the map.
      this.map.markers.add(this.marker);

      this.updateMarker();
    });


    /* let count = 0;
    let flag = true;
    setInterval(() => {
      if (count < 75 && flag === true) {
        count += 1;
        this.lng = this.lng + 0.01;
        marker.setOptions({
          position: [this.lng, this.lat]
        });
      } else if (count > -50) {
        flag = false;
        count -= 1;

        this.lng = this.lng - 0.01;
        marker.setOptions({
          htmlContent: '<image src="assets/img/icon/truck-icon-red.png" style="width:20px; transform: rotate(-90deg);"/>',
          position: [this.lng, this.lat]
        });
      }

    }, 100);

    this.map.events.add('mouseover', marker, () => {
      marker.togglePopup();
    });
    this.map.events.add('mouseleave', marker, () => {
      marker.togglePopup();
    }); */



    // this.map.imageSprite.add('blue-truck-icon', 'assets/img/icon/truck-icon-red.png');
    // /*Create a data source and add it to the map*/
    // const dataSource = new atlas.source.DataSource();
    // this.map.sources.add(dataSource);
    // let point = new atlas.Shape(new atlas.data.Point([79.088, 21.145]));

    // // Add the symbol to the data source.
    // dataSource.add([point]);

    // // Add a layer for rendering point data as symbols.
    // this.map.layers.add(new atlas.layer.SymbolLayer(dataSource, null, {
    //   iconOptions: {
    //     image: 'blue-truck-icon',
    //     rotation: 90,
    //     ignorePlacement: true,
    //     // For smoother animation, allow symbol to overlap all other symbols on the map.
    //     allowOverlap: true,
    //     size: 0.1
    //   }, textOptions: {
    //     //For smoother animation, ignore the placement of the text. This skips the label collision calculations and allows the text to overlap map labels.
    //     ignorePlacement: true,

    //     //For smoother animation, allow text to overlap all other symbols on the map.
    //     allowOverlap: true
    // }
    // }));

    // /* Gets co-ordinates of clicked location*/
    // this.map.events.add('click', (e) => {
    //   /* Update the position of the point feature to where the user clicked on the map. */
    //   point.setCoordinates(e.position);
    // });

    // setInterval(() => {
    //   //this.lat = this.lat + 0.1;
    //   this.lng = this.lng + 0.1;
    //   point.setCoordinates([this.lng, this.lat]);
    // }, 1000);

  }

  updateMarker() {
    let count = 0;
    setInterval(() => {
      /* this.getTrackingResponse().subscribe((response) => {
        this.trackingResponse = response; */
        this.lng += 0.001;
        this.marker.setOptions({
          htmlContent: '<image src="assets/img/icon/truck-icon-red.png" style="width:20px; transform: rotate(90deg);"/>',
          position: [this.lng, this.lat]
        });
        if (count === 30) {
          this.updateMapCenter();
          count = 0;
        } else {
          count ++;
        }
   /*    }); */
    }, 100);
  }
  getTrackingResponse() {
    const payload: VehicleIdFromDeviceId = { vehicle_ids: ['999'] };
    return this.trackingService.getLiveLatitudelongitudeOfTheDevice_1(payload);
  }

  updateMapCenter() {
    this.map.setCamera({
      center: [this.lng, this.lat],
      duration: 200,
      type: 'fly'
    });
  }
}
