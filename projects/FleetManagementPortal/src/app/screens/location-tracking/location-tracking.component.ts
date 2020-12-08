import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import { ActivatedRoute, Router } from '@angular/router';
import {
  TrackingService, VehicleIdFromDeviceId, MaintenanceForecastResourceService,
  VehicleStateControllerService, MutipleVehicleDTO, TelemetryResourceService
} from 'api-lib';
import { of, Subscription } from 'rxjs';
import { TimeZoneService, CryptoServiceService } from 'common-lib';

@Component({
  selector: 'app-location-tracking',
  templateUrl: './location-tracking.component.html',
  styleUrls: ['./location-tracking.component.scss']
})
export class LocationTrackingComponent implements OnInit, OnDestroy {

  public mapReady = false;
  lat = {};
  lng = {};
  selectedVehicleIds: any;
  map: Atlas.Map;
  trackingResponse: any;
  marker: Atlas.HtmlMarker[];
  i: number[] = [];
  deltaLat: number[] = [];
  deltaLng: number[] = [];
  index = 0;
  noOfVehicles: number;
  interval: NodeJS.Timer;
  point = {};
  symbolLayer = [];
  count = 0;
  movementInteral: NodeJS.Timer[] = [];
  popup: any;
  index1: number;
  vehicleRegNumbers: any = [];
  trackingApiSubscription: Subscription;
  firstFlag = true;
  mapKey: string;
  mapCenter: any;
  trackingApiInterval: number;
  infoCardOpen = false;
  infocardVehicle: any = {};
  vehicleVinNumbers: any = [];
  carOwnerName: any;
  isActiveStatus: any = [];
  connectionStatus = [];
  ignitionStatus = [];
  isFirstExpansionPanelOpened = false;
  isSecondExpansionPanelOpened = false;
  theme: any;
  historyStateData: any;
  regionsData: any;

  constructor(private activatedRoute: ActivatedRoute, public router: Router, private cryptoService: CryptoServiceService,
              private trackingService: TrackingService, private timeZoneService: TimeZoneService,
              private vehicleStateControllerService: VehicleStateControllerService,
              private telemetryResourceService: TelemetryResourceService,
              private maintenanceForecastResourceService: MaintenanceForecastResourceService) {
      this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
      this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
      this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
      this.trackingApiInterval = cryptoService.decryptData(localStorage.getItem('config')).trackingApiInterval;
  }

  ngOnInit() {
    this.topFunction();
    this.fetchOwnerName();

    if (history.state.data) {
      this.historyStateData = history.state.data;
      localStorage.setItem('historyStateData', this.cryptoService.encryptData(this.historyStateData));
    } else if (localStorage.getItem('historyStateData')) {
      this.historyStateData = this.cryptoService.decryptData(localStorage.getItem('historyStateData'));
    }

    if (this.historyStateData !== undefined) {
      this.selectedVehicleIds = this.historyStateData.vehicleIds;

      this.historyStateData.regNos.forEach((regNo, index) => {
        this.vehicleRegNumbers[this.selectedVehicleIds[index]] = regNo;
      });

      this.historyStateData.vinNos.forEach((vinNo, index) => {
        this.vehicleVinNumbers[this.selectedVehicleIds[index]] = vinNo;
      });

      this.historyStateData.isActive.forEach((status, index) => {
        this.isActiveStatus[this.selectedVehicleIds[index]] = status;
      });
      this.fetchVehicleStatus();
    }

    // this.activatedRoute.queryParams.subscribe(params => {
    //   console.log('params', params);
    //   this.selectedVehicleIds = params.vehicleIds;
    //   this.selectedVehicleIds = JSON.parse(this.selectedVehicleIds);
    //   let vehicleRegNumbers = params.regNos;
    //   vehicleRegNumbers = JSON.parse(vehicleRegNumbers);
    //   vehicleRegNumbers.forEach((regNo, index) => {
    //     this.vehicleRegNumbers[this.selectedVehicleIds[index]] = regNo;
    //   });
    //   let vehicleVinNumbers = params.vinNos;
    //   vehicleVinNumbers = JSON.parse(vehicleVinNumbers);
    //   vehicleVinNumbers.forEach((vinNo, index) => {
    //     this.vehicleVinNumbers[this.selectedVehicleIds[index]] = vinNo;
    //   });
    //   let isActiveStatus = params.isActive;
    //   isActiveStatus = JSON.parse(isActiveStatus);
    //   isActiveStatus.forEach((status, index) => {
    //     this.isActiveStatus[this.selectedVehicleIds[index]] = status;
    //   });

    //   this.fetchVehicleStatus();
    // });

    // this.lat = 21.1451;
    // this.lng = 79.0881;

    if (localStorage.getItem('regionsData') !== null) {
      this.regionsData = this.cryptoService.decryptData(localStorage.getItem('regionsData'));
      this.mapCenter = [Number(this.regionsData.centroids.longitude), Number(this.regionsData.centroids.latitude)];
    }

    this.map = new Atlas.Map('myMap', {
      center: this.mapCenter,
      zoom: 5,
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

    // Wait until the map resources are ready.
    this.map.events.add('ready', () => {
      console.log('mapo ready');
      this.mapReady = true;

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

      this.addMarker();

    });
  }


  /**
   * Adds marker
   */
  addMarker() {
    this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/bluevehicle.svg');
    this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/redvehicle.svg');
    this.map.imageSprite.add('gray-vehicle-icon', 'assets/img/icon/greyvehicle.svg');

    this.getTrackingResponse().subscribe(response => {
      console.log('response', response);
      this.trackingResponse = response;
      console.log('tracking response', this.trackingResponse);
      this.marker = [];
      this.noOfVehicles = response.length;

      /*Create a data source and add it to the map*/
      const dataSource = new Atlas.source.DataSource(null, {
        cluster: true,

        // The radius in pixels to cluster points together.
        clusterRadius: 50,
      });
      this.map.sources.add(dataSource);
      let index = 0;
      response.forEach((vehicle) => {
        const longitude = Number(JSON.parse(vehicle.location).longitude);
        const latitude = Number(JSON.parse(vehicle.location).latitude);

        // const longitude = vehicle.location_coordinates.longitude;
        // const latitude = vehicle.location_coordinates.latitude;

        this.lng[vehicle.assetId] = longitude;
        this.lat[vehicle.assetId] = latitude;
        // this.updateMapCenter();

        this.popup = new Atlas.Popup({
          pixelOffset: [0, 0],
          closeButton: false
        });

        let clusterColor;
        if (this.theme === 'old') {
          clusterColor = '#3F51B5';
        } else {
          clusterColor = '#23036A';
        }
        // Create a bubble layer for rendering clustered data points.
        const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, null, {
          radius: 20,
          color: clusterColor,
          strokeWidth: 0,
          filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
        });

        let iconImage = 'blue-vehicle-icon';
        if (this.connectionStatus[vehicle.assetId] === 'offline') {
          iconImage = 'gray-vehicle-icon';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: vehicle.assetId,
          icon: iconImage
        }));
        this.point[vehicle.assetId] = point;
        // Add the symbol to the data source.
        dataSource.add([point]);

        const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, null, {
          iconOptions: {
            image: ['get', 'icon'],
            // rotation: vehicle.heading,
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
        this.symbolLayer[vehicle.assetId] = symbolLayer;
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

        this.popupControl(symbolLayer, index);

        index++;

      });
      this.updateMapCenter();
    });


    this.updateMarker();

  }


  /**
   * controls popup
   * @param symbolLayer symbol layer of marker
   * @param index index representing the marker
   */
  popupControl(symbolLayer, index) {
    let count = 0;
    this.symbolLayer.forEach((symbol) => {
      if (symbol === symbolLayer) {
        index = count;
      }
      count++;
    });
    /* this.map.events.add('mouseover', symbolLayer, (e) => {
      this.markerHovered(e);
    });
    this.map.events.add('mouseleave', symbolLayer, () => {
      this.hidePopup();
    }); */
    this.map.events.add('click', symbolLayer, (e) => {
      this.openVehicleInfoCard(e);
      // this.markerHovered(e);
    });
  }


  /**
   * Updates marker
   */
  updateMarker() {
    let count = 0;
    this.interval = setInterval(() => {
      this.count++;
      this.index++;
      this.trackingApiSubscription = this.getTrackingResponse().subscribe((response) => {
        this.trackingResponse = response;
        console.log('tracking response', this.trackingResponse);
        this.trackingResponse.forEach(vehicle => {

          const longitude = Number(JSON.parse(vehicle.location).longitude);
          const latitude = Number(JSON.parse(vehicle.location).latitude);

          // const longitude = vehicle.location_coordinates.longitude;
          // const latitude = vehicle.location_coordinates.latitude;
          // console.log('longitude ' + longitude + ', latitude ' + latitude);

          this.i[vehicle.assetId] = 0;
          const numDeltas = 100;
          this.deltaLat[vehicle.assetId] = (latitude - this.lat[vehicle.assetId]) / numDeltas;
          this.deltaLng[vehicle.assetId] = (longitude - this.lng[vehicle.assetId]) / numDeltas;

          this.moveMarker(vehicle.assetId);
        });
      });

      if (count === 2 && this.trackingResponse && this.trackingResponse.length < 2) {
        this.updateMapCenter();
        count = 0;
      } else {
        count++;
      }
      /*    }); */
    }, this.trackingApiInterval * 1000);
  }


  /**
   * Gets tracking response
   * @returns  observable with tracking response
   */
  getTrackingResponse() {
    // const payload: VehicleIdFromDeviceId = { vehicle_ids: this.selectedVehicleIds };
    // return this.trackingService.getLiveLatitudelongitudeOfTheDevice_1(payload);
    const vehicleIds = [];
    this.selectedVehicleIds.forEach(selectedVehicleId => {
      vehicleIds.push(Number(selectedVehicleId));
    });
    const payload: Array<number> = vehicleIds;
    return this.telemetryResourceService.trackUsingPOST(payload);

    // return of([{
    //   created_by: null,
    //   created_on: null,
    //   device_id: 321,
    //   heading: 90,
    //   is_active: null,
    //   location_coordinates: [{ 'longitude': (79.0981 + (this.count / 100)), 'latitude': 21.1551 }],
    //   location_text: null,
    //   odometer: null,
    //   packet_generated_time: null,
    //   packet_received_time: null,
    //   speed: null,
    //   track_point: null,
    //   tracking_id: 2,
    //   updated_by: null,
    //   updated_on: null,
    //   vehicle_id: 999
    // }, {
    //   created_by: "fmp",
    //   created_on: "2019-02-18T10:59:32.999999",
    //   device_id: 180601088,
    //   heading: 90,
    //   is_active: true,
    //   location_coordinates: [{ 'longitude': 79.0881, 'latitude': 21.1451 }],
    //   location_text: "baner, pune",
    //   odometer: 12,
    //   packet_generated_time: "2019-02-18T10:59:32.999999",
    //   packet_received_time: "2019-02-18T10:59:32.999999",
    //   speed: 52,
    //   track_point: "TRACK",
    //   tracking_id: 3,
    //   updated_by: "thursday",
    //   updated_on: "2019-02-18T10:59:32.999999",
    //   vehicle_id: 123
    // }]);
  }


  /**
   * Updates map center
   */
  updateMapCenter() {
    if (Object.keys(this.lng).length > 1) {
      // const clusterCenter = this.calculateCenter();
      // const zoomLevel = this.calculateZoomLevel(clusterCenter);
      // this.map.setCamera({
      //   center: clusterCenter,
      //   zoom: zoomLevel,
      //   duration: 200,
      //   type: 'fly'
      // });

      const mapBounds = this.calculateBounds();
      this.map.setCamera({
        bounds: mapBounds,
        padding: 100,
        duration: 200,
        type: 'fly'
      });

    } else {
      if (this.firstFlag) {
        this.firstFlag = false;
        this.map.setCamera({
          center: [this.lng[this.selectedVehicleIds[0]], this.lat[this.selectedVehicleIds[0]]],
          zoom: 11,
          duration: 200,
          type: 'fly'
        });
      } else {
        this.map.setCamera({
          center: [this.lng[this.selectedVehicleIds[0]], this.lat[this.selectedVehicleIds[0]]],
          duration: 200,
          type: 'fly'
        });
      }
    }

  }

  calculateBounds() {
    let north = JSON.parse(this.trackingResponse[0].location).latitude;
    let south = JSON.parse(this.trackingResponse[0].location).latitude;
    let east = JSON.parse(this.trackingResponse[0].location).longitude;
    let west = JSON.parse(this.trackingResponse[0].location).longitude;

    this.trackingResponse.forEach(element => {

      if (JSON.parse(element.location).latitude > north) {
        north = JSON.parse(element.location).latitude;
      }
      if (JSON.parse(element.location).latitude < south) {
        south = JSON.parse(element.location).latitude;
      }
      if (JSON.parse(element.location).longitude > east) {
        east = JSON.parse(element.location).longitude;
      }
      if (JSON.parse(element.location).longitude < west) {
        west = JSON.parse(element.location).longitude;
      }
    });
    // this.setMapBounds([west, south, east, north]);
    return [west, south, east, north];
  }

  /**
   * Calculates center of map in case of multiple points
   * @returns  center
   */
  // calculateCenter() {
  //   let lat = 0;
  //   let lng = 0;
  //   this.lat.forEach((latitude) => {
  //     lat = lat + latitude;
  //   });
  //   this.lng.forEach((longitude) => {
  //     lng = lng + longitude;
  //   });
  //   return [lng / this.lng.length, lat / this.lat.length];
  // }


  /**
   * Calculates zoom level
   * @param center coordinates of center point
   * @returns  zoom level of map
   */
  // calculateZoomLevel(center) {
  //   let maxDistance = 0;
  //   for (let i = 0; i < this.lat.length; i++) {
  //     const distance = this.getDistanceFromLatLonInKm(this.lat[i], this.lng[i], center[1], center[0]);
  //     if (distance > maxDistance) {
  //       maxDistance = distance;
  //     }
  //   }
  //   console.log('distance', maxDistance);
  //   if (maxDistance > 900) {
  //     return 1;
  //   } else if (maxDistance > 700) {
  //     return 2;
  //   } else if (maxDistance > 560) {
  //     return 3;
  //   } else if (maxDistance > 450) {
  //     return 4;
  //   } else if (maxDistance > 350) {
  //     return 5;
  //   } else if (maxDistance > 250) {
  //     return 6;
  //   } else if (maxDistance > 140) {
  //     return 7;
  //   } else if (maxDistance > 35) {
  //     return 8;
  //   } else {
  //     return 9;
  //   }
  // }


  /**
   * Gets distance between 2 points from lat lon in km
   * @param lat1 latitude of point1
   * @param lon1 longitude of point1
   * @param lat2 latitude of point2
   * @param lon2 longitude of point2
   * @returns  distance in km
   */
  getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = this.deg2rad(lat2 - lat1);  // deg2rad below
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2)
      ;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
  }


  /**
   * Deg2rads converts a number in degree to radian
   * @param deg value in degree
   * @returns  value in radian
   */
  deg2rad(deg) {
    return deg * (Math.PI / 180);
  }


  /**
   * Moves marker smoothly along the coordinates
   * @param index represents the marker which needs to be moved
   */
  moveMarker(index) {
    this.lat[index] += this.deltaLat[index];
    this.lng[index] += this.deltaLng[index];

    this.point[index].setCoordinates([this.lng[index], this.lat[index]]);


    if (this.i[index] !== 100) {
      this.i[index]++;
      setTimeout(() => {
        this.moveMarker(index);
      }, 50);
    }

  }

  fetchOwnerName() {
    this.carOwnerName = JSON.parse(localStorage.getItem('userData')).firstName
                      + ' ' + JSON.parse(localStorage.getItem('userData')).lastName;
  }

  openVehicleInfoCard(e) {
    const id = e.shapes[0].getProperties().id;
    const index = this.trackingResponse.findIndex(item => item.assetId === id);
    this.infocardVehicle = this.trackingResponse[index];
    this.infocardVehicle.odometer = JSON.parse(this.infocardVehicle.parameters).deviceParam.odometer;
    this.infocardVehicle.is_active = this.isActiveStatus[id];

    this.getVehicleMaintenanceDataByVehicleIds([this.infocardVehicle.assetId]).then((response) => {
      this.infocardVehicle['regNo'] = this.vehicleRegNumbers[id];
      this.infocardVehicle['vinNo'] = this.vehicleVinNumbers[id];
      this.infocardVehicle['maintenanceDue'] = response;
      this.infocardVehicle['ignitionStatus'] = '-';

      if (this.ignitionStatus[id] === 'ignition_on') {
        this.infocardVehicle['ignitionStatus'] = 'On';
      } else if (this.ignitionStatus[id] === 'ignition_off') {
        this.infocardVehicle['ignitionStatus'] = 'Off';
      } else {
        this.infocardVehicle['ignitionStatus'] = '-';
      }

      this.infoCardOpen = true;
      let reqParam: MutipleVehicleDTO;
      reqParam = {
        vehicleID: [this.infocardVehicle.assetId]
      };
      // this.vehicleStateControllerService.getVehiclePoolByVehicleIdUsingPOST(reqParam).subscribe(response => {
      //   if (response[0]) {
      //     if (response[0].ignitionStatus === 'ignition_on') {
      //       this.infocardVehicle['ignitionStatus'] = 'On';
      //     } else {
      //       this.infocardVehicle['ignitionStatus'] = 'Off';
      //     }
      //   }
      // },
      //   error => {

      //   });


      this.infoCardOpen = true;
    });

  }

  fetchVehicleStatus() {
    let reqParam: MutipleVehicleDTO;
    reqParam = {
      vehicleID: this.selectedVehicleIds
    };
    this.vehicleStateControllerService.getVehiclePoolByVehicleIdUsingPOST(reqParam).subscribe(response => {
      console.log('sstasd', response);
      response.forEach((data) => {
        const index = this.selectedVehicleIds.findIndex(item => Number(item) === data.vehicleID);
        // console.log('veh id', data.vehicleID);
        // console.log('index', index);
        this.connectionStatus[data.vehicleID] = data.connectionStatus;
        this.ignitionStatus[data.vehicleID] = data.ignitionStatus;
      });

    },
      error => {

      });
  }

  /**
   * Methods initiates when mouse hovers on vehicle marker
   * @param e hover event
   */
  markerHovered(e) {
    try {
      if (!this.popup.isOpen()) {
        let content;
        // let marker = e.target;
        const marker = e;

        const id = e.shapes[0].getProperties().id;
        const index = this.trackingResponse.findIndex(item => item.assetId === id);


        console.log('popup open', index);

        const longitude = Number(JSON.parse(this.trackingResponse[index].location).longitude);
        const latitude = Number(JSON.parse(this.trackingResponse[index].location).latitude);

        // const longitude = this.trackingResponse[index].location_coordinates.longitude;
        // const latitude = this.trackingResponse[index].location_coordinates.latitude;

        const time = this.trackingResponse[index].packetGeneratedTime.split('T');
        const formattedTime = this.timeZoneService.UTCtoLocalTimeZoneCustomString(time[0] + ' ' + time[1]);
        const speed = this.trackingResponse[index].velocity ? this.trackingResponse[index].velocity + ' kmph' : '-';
        let ignitionStatus;
        if (this.ignitionStatus[id] === 'ignition_on') {
          ignitionStatus = 'On';
        } else if (this.ignitionStatus[id] === 'ignition_off') {
          ignitionStatus = 'Off';
        } else {
          ignitionStatus = '-';
        }
        const connectionStatus = this.connectionStatus[id] ? this.connectionStatus[id] : '-';
        content = '<table class="map-popup">' +
          '  <tr>' +
          '    <td><b>Vehicle No.:</b></td>' +
          '    <td>' + this.vehicleRegNumbers[id] + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Status:</b></td>' +
          '    <td>' + connectionStatus + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Ignition:</b></td>' +
          '    <td>' + ignitionStatus + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Car Owner:</b></td>' +
          '    <td>KPIT</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Speed:</b></td>' +
          '    <td>' + speed + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Location:</b></td>' +
          '    <td>' + longitude + ', ' + latitude + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Device ID:</b></td>' +
          '    <td>' + this.trackingResponse[index].deviceId + '</td>' +
          '  </tr>' +
          '  <tr>' +
          '    <td><b>Packet Time:</b></td>' +
          '    <td>' + formattedTime + '</td>' +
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

        // Update the content and position of the popup.
        this.popup.setOptions({
          content: '<div style="padding:10px;">' + content + '</div>',
          // position: marker.position
          position: [longitude, latitude]
        });

        // Open the popup.
        this.popup.open(this.map);
      }
    } catch (e) {

    }

  }


  /**
   * Hides popup
   */
  hidePopup() {
    this.popup.close();
  }

  breadcrumbRouting(path) {
    if (path === 'device-management') {
      this.router.navigate(['/screens/device-management/vehicle-list']);
    } else if (path === 'remote-diagnostic') {
      this.router.navigate(['/screens/remote-diagnostic/vehicle-dtc-list']);
    } else if (path === 'ota-updates') {
      this.router.navigate(['/screens/ota-updates/vehicle-ota-list']);
    }
  }

  onResized(event) {
    this.map.resize();
  }

  topFunction() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  }

  @HostListener('window:beforeunload')
  ngOnDestroy() {
    this.map.stop();
    this.map.dispose();
    if (this.trackingApiSubscription) {
      this.trackingApiSubscription.unsubscribe();
    }
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  /**
   * Closes popup
   */
  closePopup() {
    this.infoCardOpen = false;
  }

  /**
   * Gets vehicle maintenance data by vehicle ids
   * @param vehicleIds
   */
  getVehicleMaintenanceDataByVehicleIds(vehicleIds: [number]) {
    return new Promise((resolve, reject) => {
      this.maintenanceForecastResourceService.getForecastByAssetUsingPOST(vehicleIds).subscribe(response => {
        if (response && response[0]) {
          resolve(response[0].nextSeviceDate);
        } else {
          resolve('');
        }
      },
        (error) => {
          console.log('error', error);
          reject(error);
        });
    });
  }

  navigateToVehicleProfile(vehicleId) {
    this.router.navigate(['screens/device-management/vehicle-profile/'], { queryParams: { vehicleId } });
  }
}
