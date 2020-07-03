import { Component, OnInit } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import { CryptoServiceService } from 'common-lib';
import { VehicleResourceService, TrackingService, VehicleIdFromDeviceId } from 'api-lib';


@Component({
  selector: 'app-dashboard-map',
  templateUrl: './dashboard-map.component.html',
  styleUrls: ['./dashboard-map.component.scss']
})
export class DashboardMapComponent implements OnInit {
  map: Atlas.Map;
  mapKey: string;
  mapCenter: [];
  vehicleListSubscription: any;
  totalVehicleCount = 0;
  selectedVehicleIds: any[];
  marker: any[];
  trackingData: any;
  lng: any = [];
  lat: any = [];
  point = [];
  symbolLayer: any = [];
  infoCardOpen = false;

  constructor(private cryptoService: CryptoServiceService, private vehicleResourceService: VehicleResourceService,
              private trackingService: TrackingService) {
    this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
    this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
   }

  ngOnInit() {
    this.vehicleListSubscription = this.vehicleResourceService.getAllVehiclesUsingGET(0, 100, ['asc'], 'response')
      .subscribe((response) => {
        console.log('vehicles', response.body);
        this.totalVehicleCount = response.body.length;
        console.log('length', this.totalVehicleCount);

        this.selectedVehicleIds = [];

        response.body.forEach((vehicle) => {
          this.selectedVehicleIds.push(vehicle.vehicleId.toString());
        });
        const payload: VehicleIdFromDeviceId = { vehicle_ids: this.selectedVehicleIds };
        this.trackingService.getLiveLatitudelongitudeOfTheDevice_1(payload).subscribe((trackingData) => {
          console.log('tracking', trackingData);
          this.trackingData = trackingData;
          this.totalVehicleCount = trackingData.length;
          this.addMarker();
        });
      });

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

    this.map.events.add('load', () => {
      console.log('mapo loaD');

      // Add Map type toolbar on map
      // this.map.controls.add(new Atlas.control.StyleControl({
      //   mapStyles: ['road', 'satellite', 'satellite_road_labels'],
      //   layout: 'list',
      //   style: Atlas.ControlStyle.auto
      // }), {
      //   position: Atlas.ControlPosition.TopLeft
      // });

      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });


    });
  }

  addMarker() {
    this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/bluevehicle.svg');
    this.marker = [];

    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,

      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);

    this.trackingData.forEach(vehicle => {

      const longitude = vehicle.location_coordinates.longitude;
      const latitude = vehicle.location_coordinates.latitude;

      this.lng.push(longitude);
      this.lat.push(latitude);
      // this.updateMapCenter();

      // Create a bubble layer for rendering clustered data points.
      let clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, null, {
        radius: 20,
        color: 'purple',
        strokeWidth: 0,
        filter: ['has', 'point_count'] //Only rendered data points which have a point_count property, which clusters do.
      });

      let point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
        id: 0
      }));
      this.point.push(point);
      // Add the symbol to the d
      dataSource.add([point]);

      let symbolLayer = new Atlas.layer.SymbolLayer(dataSource, null, {
        iconOptions: {
          image: 'blue-vehicle-icon',
          rotation: vehicle.heading,
          anchor: 'center',
          ignorePlacement: true,
          // For smoother animation, allow symbol to overlap all other symbols on the map.
          allowOverlap: true,
          size: 1
        }, textOptions: {
          // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
          ignorePlacement: true,

          // For smoother animation, allow text to overlap all other symbols on the map.
          allowOverlap: true
        },
        fadeDuration: 0,
        filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.

      });
      this.symbolLayer.push(symbolLayer);
      // Add a layer for rendering point data as symbols.
      this.map.layers.add([
        clusterBubbleLayer,
        // Create a symbol layer to render the count of locations in a cluster.
        new Atlas.layer.SymbolLayer(dataSource, null, {
          iconOptions: {
            image: 'none' // Hide the icon image.
          },
          textOptions: {
            textField: ['get', 'point_count_abbreviated'],
            offset: [0, 0.4],
            color: 'white'
          }
        }),
        symbolLayer
      ]);

    });
  /*   for (let  i = 0; i < this.point.length; i ++ ) {
      this.point[i].setCoordinates([this.lng[i], this.lat[i]]);
    } */
  }


  onResized(event) {
    this.map.resize();
  }

}
