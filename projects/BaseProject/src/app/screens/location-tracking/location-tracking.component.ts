import { Component, OnInit, OnDestroy } from '@angular/core';
import * as atlas from 'azure-maps-control';
import { ActivatedRoute } from '@angular/router';
import { TrackingService, VehicleIdFromDeviceId } from 'api-lib';
import { of } from 'rxjs';

@Component({
  selector: 'app-location-tracking',
  templateUrl: './location-tracking.component.html',
  styleUrls: ['./location-tracking.component.scss']
})
export class LocationTrackingComponent implements OnInit, OnDestroy {

  public mapReady = false;
  lat: number[] = [];
  lng: number[] = [];
  selectedVehicleIds: any;
  map: atlas.Map;
  trackingResponse: any;
  marker: atlas.HtmlMarker[];
  i: number;
  deltaLat: number;
  deltaLng: number;
  index = 0;
  noOfVehicles: number;
  interval: NodeJS.Timer;

  constructor(private activatedRoute: ActivatedRoute, private trackingService: TrackingService) { }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(params => {
      console.log("params", params);
      this.selectedVehicleIds = params.vehicleIds;
      this.selectedVehicleIds = JSON.parse(this.selectedVehicleIds);
      console.log('selected vehicle', this.selectedVehicleIds);
      console.log('selected vehicle length', this.selectedVehicleIds.length);
    });
    // this.lat = 21.1451;
    // this.lng = 79.0881;
    this.map = new atlas.Map('myMap', {
      center: [79.088, 21.145],
      zoom: 11,
      language: 'en-US',
      view: 'Auto',
      renderWorldCopies: false,
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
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
        mapStyles: ['road', 'night', 'satellite', 'satellite_road_labels'],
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
      console.log('length', response.length);

      this.marker = [];
      this.noOfVehicles = response.length;

      response.forEach((vehicle) => {
        console.log('locasiofknv', JSON.parse(vehicle.location_coordinates));
        // console.log('locasiofknv', vehicle.location_coordinates);
        const longitude = JSON.parse(vehicle.location_coordinates).longitude;
        const latitude = JSON.parse(vehicle.location_coordinates).latitude;

        // const longitude = vehicle.location_coordinates[0].longitude;
        // const latitude = vehicle.location_coordinates[0].latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);
        this.updateMapCenter();

        console.log('longitude ' + longitude + ', latitude ' + latitude);

        let popup = '<table class="map-popup">' +
          '  <tr>' +
          '    <td><b>Vehicle No.:</b></td>' +
          '    <td>' + vehicle.vehicle_id + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Status:</b></td>' +
          '    <td>Online</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Ignition:</b></td>' +
          '    <td>On</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Car Owner:</b></td>' +
          '    <td>KPIT</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Speed:</b></td>' +
          '    <td>' + vehicle.speed + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Location:</b></td>' +
          '    <td>' + longitude + ', ' + latitude + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Device ID:</b></td>' +
          '    <td>' + vehicle.device_id + '</td>' +
          '  </tr>' +
          // '  <tr>' +
          // '    <td><b>Alert 1:</b></td>' +
          // '    <td style="color:red;">Over Speeding</td>' +
          // '  </tr>' +
          // '  <tr>' +
          // '    <td><b>Alert 2:</b></td>' +
          // '    <td style="color:red;">Harsh Breaking</td>' +
          // '  </tr>' +
          '</table>';

        console.log('heading', vehicle.heading);
        const marker = new atlas.HtmlMarker({
          htmlContent: '<image src="assets/img/icon/truck-icon-blue.png" style="width:20px; transform: rotate(' + vehicle.heading + 'deg);"/>',
          color: 'Purple',
          text: '2',
          position: [longitude, latitude],
          popup: new atlas.Popup({
            content: popup,
            pixelOffset: [0, -30]
          })
        });

        this.marker.push(marker);

        // Create a HTML marker and add it to the map.
        this.map.markers.add(marker);

        this.map.events.add('mouseover', marker, () => {
          marker.togglePopup();
        });
        this.map.events.add('mouseleave', marker, () => {
          marker.togglePopup();
        });
      });
    });




    this.updateMarker();
    /*   }); */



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
    this.interval = setInterval(() => {
      this.index++;
      this.getTrackingResponse().subscribe((response) => {
        this.trackingResponse = response;
        console.log('tracking response', this.trackingResponse);
        let index = 0;
        this.trackingResponse.forEach(vehicle => {

          const longitude = JSON.parse(vehicle.location_coordinates).longitude;
          const latitude = JSON.parse(vehicle.location_coordinates).latitude;
          // console.log('locasiofknv', vehicle.location_coordinates);

          // const longitude = vehicle.location_coordinates[0].longitude;
          // const latitude = vehicle.location_coordinates[0].latitude;
          console.log('longitude ' + longitude + ', latitude ' + latitude);

          this.i = 0;
          let numDeltas = 100;
          this.deltaLat = (latitude - this.lat[index]) / numDeltas;
          this.deltaLng = (longitude - this.lng[index]) / numDeltas;

          /*         this.lat = lat;
                  this.lng = lng; */

          this.moveMarker(index);
          index++;
        });
      });

      if (count === 2) {
        this.updateMapCenter();
        count = 0;
      } else {
        count++;
      }
      /*    }); */
    }, 5000);
  }
  getTrackingResponse() {
    const payload: VehicleIdFromDeviceId = { vehicle_ids: this.selectedVehicleIds };
    return this.trackingService.getLiveLatitudelongitudeOfTheDevice_1(payload);
    /* return of([{
      created_by: null,
      created_on: null,
      device_id: 321,
      heading: 90,
      is_active: null,
      location_coordinates: [{'longitude':79.0981+(this.index/100),'latitude':21.1551}],
      location_text: null,
      odometer: null,
      packet_generated_time: null,
      packet_received_time: null,
      speed: null,
      track_point: null,
      tracking_id: 2,
      updated_by: null,
      updated_on: null,
      vehicle_id: 999
    }, {
      created_by: "fmp",
      created_on: "2019-02-18T10:59:32.999999",
      device_id: 180601088,
      heading: 90,
      is_active: true,
      location_coordinates: [{'longitude':79.0881+(this.index/100),'latitude':21.1451}],
      location_text: "baner, pune",
      odometer: 12,
      packet_generated_time: "2019-02-18T10:59:32.999999",
      packet_received_time: "2019-02-18T10:59:32.999999",
      speed: 52,
      track_point: "TRACK",
      tracking_id: 3,
      updated_by: "thursday",
      updated_on: "2019-02-18T10:59:32.999999",
      vehicle_id: 123
    }]); */
  }

  updateMapCenter() {
    this.map.setCamera({
      center: [this.lng[0], this.lat[0]],
      duration: 200,
      type: 'fly'
    });
  }

  moveMarker(index) {
    this.lat[index] += this.deltaLat;
    this.lng[index] += this.deltaLng;

    let popup = '<table class="map-popup">' +
      '  <tr>' +
      '    <td><b>Vehicle No.:</b></td>' +
      '    <td>' + this.trackingResponse[index].vehicle_id + '</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Status:</b></td>' +
      '    <td>KAZ-813</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Ignition:</b></td>' +
      '    <td>KAZ-813</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Car Owner:</b></td>' +
      '    <td>KAZ-813</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Speed:</b></td>' +
      '    <td>KAZ-813</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Location:</b></td>' +
      '    <td>' + this.lng + ', ' + this.lat + '</td>' +
      '  </tr>' +
      '  <tr>' +
      '    <td><b>Device ID:</b></td>' +
      '    <td>' + this.trackingResponse[index].device_id + '</td>' +
      '  </tr>' +
      // '  <tr>' +
      // '    <td><b>Alert 1:</b></td>' +
      // '    <td style="color:red;">Over Speeding</td>' +
      // '  </tr>' +
      // '  <tr>' +
      // '    <td><b>Alert 2:</b></td>' +
      // '    <td style="color:red;">Harsh Breaking</td>' +
      // '  </tr>' +
      '</table>';

    this.marker[index].setOptions({
      htmlContent: '<image src="assets/img/icon/truck-icon-blue.png" style="width:20px; transform: rotate(' + this.trackingResponse[index].heading + 'deg);"/>',
      position: [this.lng[index], this.lat[index]]
    });

    if (this.i !== 100) {
      this.i++;
      setTimeout(() => {
        this.moveMarker(index);
      }, 50);
    }

  }

  ngOnDestroy() {
    this.map.stop();
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
