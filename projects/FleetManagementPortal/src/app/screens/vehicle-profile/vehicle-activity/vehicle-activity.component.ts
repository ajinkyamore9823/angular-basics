import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { AccordionConfig } from 'ngx-bootstrap/accordion';
import * as Atlas from 'azure-maps-control';
import { CryptoServiceService, ErrorHandlingService, TimeZoneService } from 'common-lib';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ActivityInfoResourceService, TrackingService,
         VehicleIdFromDeviceId, VehicleResourceService, TelemetryResourceService } from 'api-lib';
import { element } from 'protractor';
declare let FullscreenControl;

(window as any).global = window;
// @ts-ignore
window.Buffer = window.Buffer || require('buffer').Buffer;
// const Buffer = require('buffer').Buffer;
const wkx = require('wkx');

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
  mapCenter: any;
  vehicleId: string;
  vehicleSubscription: Subscription;
  assetIconSubscription: Subscription;
  vehicleActivitySubscription: Subscription;
  vehicleResponse: any = {};
  activityResponse = [];
  expandedTripDetails = {};
  dataSource: any;
  trackingResponse: any;
  symbolLayer: Atlas.layer.SymbolLayer;
  liveVehicle: Atlas.Shape;
  interval: NodeJS.Timer;
  trackingApiSubscription: Subscription;
  lng: any;
  lat: any;
  i: number;
  deltaLat: number;
  deltaLng: number;
  startTripPopup: Atlas.Popup;
  endTripPopup: Atlas.Popup;
  dataNotFound = false;
  isLoading = false;
  assetIconUrl;
  regionsData: any;

  constructor(private cryptoService: CryptoServiceService,
              private activatedRoute: ActivatedRoute,
              private trackingService: TrackingService,
              private activityInfoResourceService: ActivityInfoResourceService,
              private vehicleResourceService: VehicleResourceService,
              private timeZoneService: TimeZoneService,
              private telemetryResourceService: TelemetryResourceService,
              private errorHandlingService: ErrorHandlingService) {
    this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
    this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
  }

  ngOnInit() {
    this.loadMap();
    this.activatedRoute.queryParams.subscribe(params => {
      this.vehicleId = params.vehicleId;
      this.getActivityDetailsByVehicleId(this.vehicleId);
      this.getVehicleDetailsByVehicleId(this.vehicleId);
      this.getAssetIconByAssetId(this.vehicleId);
    });
  }

  getVehicleDetailsByVehicleId(vehicleId) {
    this.vehicleSubscription = this.vehicleResourceService.getActiveVehiclesByVehicleIdListUsingGET(vehicleId).
    subscribe((response) => {
      this.vehicleResponse = response[0];
    }, (error) => {
      console.log(error);
      this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
    });
  }

  getActivityDetailsByVehicleId(vehicleId) {
    this.isLoading = true;
    this.vehicleActivitySubscription = this.activityInfoResourceService.getActivityInfoUsingGET(vehicleId).subscribe((response) => {
      this.activityResponse = response;
      if (this.activityResponse.length > 0) {
        this.setExpandedTripDetails(this.activityResponse[0]);
      } else {
        this.dataNotFound = true;
      }
      this.isLoading = false;
    }, (error) => {
      this.isLoading = false;
      this.dataNotFound = true;
      console.log(error);
      this.errorHandlingService.errorHandling(error.status, '', error.error ? error.error.message : null);
    });
  }

  loadMap() {
    if (localStorage.getItem('regionsData') !== null) {
      this.regionsData = this.cryptoService.decryptData(localStorage.getItem('regionsData'));
      this.mapCenter = [Number(this.regionsData.centroids.longitude), Number(this.regionsData.centroids.latitude)];
    }

    this.map = new Atlas.Map('myMap', {
      center: this.mapCenter,
      zoom: 4,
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
      // Load the custom image icon into the map resources.
      this.map.imageSprite.add('complete-trip-start-icon', 'assets/img/icon/complete-trip-start-icon.svg');
      this.map.imageSprite.add('complete-trip-end-icon', 'assets/img/icon/complete-trip-end-icon.svg');
      this.map.imageSprite.add('live-trip-start-icon', 'assets/img/icon/live-trip-start-icon.svg');
      this.map.imageSprite.add('live-trip-end-icon', 'assets/img/icon/live-trip-end-icon.svg');
      this.map.imageSprite.add('failed-trip-icon', 'assets/img/icon/failed-trip-icon.svg');
      this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/bluevehicle.svg');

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

  plotRoute(routeData: any, activityStatus: string, distanceCoveredInPercent: any, startTime: any, endTime: any, tripEndReason: string) {
    let tripStartIcon = 'complete-trip-start-icon';
    let tripEndIcon = 'complete-trip-end-icon';
    let tripEndIconAnchor = 'bottom';
    let strokeColor = '#23036A';
    let endTripPopupPixelOffset = [0, -29];

    if (activityStatus === 'live') {
      strokeColor = '#4EAF86';
      tripStartIcon = 'live-trip-start-icon';
      tripEndIcon = 'live-trip-end-icon';
    } else if (activityStatus === 'failed') {
      strokeColor = '#3F51B5';
      tripEndIcon = 'failed-trip-icon';
      tripEndIconAnchor = 'center';
      endTripPopupPixelOffset = [0, -10];
    }

    // Wait until the map resources are ready.
    this.map.events.add('ready', () => {
      if (this.map.layers.getLayerById('liveVehicleSymbol')) {
        this.map.layers.remove('liveVehicleSymbol');
      } 
      if (this.dataSource) {
        this.dataSource.clear();
      }
      // Create a data source and add it to the map.
      this.dataSource = new Atlas.source.DataSource();
      this.map.sources.add(this.dataSource);

      const wkbBuffer = new Buffer(routeData, 'hex');
      const geometry = wkx.Geometry.parse(wkbBuffer);
      const geoJSONData = geometry.toGeoJSON().coordinates[0];
      // console.log('geometry', geometry.toGeoJSON());

      let convertedData = this.convertLatLongToLongLat(geoJSONData);
      // console.log(convertedData);
      if (activityStatus === 'failed' && distanceCoveredInPercent !== null) {
        const index = Math.round((convertedData.length * distanceCoveredInPercent) / 100);
        convertedData = convertedData.slice(0, index);
      }

      // Create a line and add it to the data source.
      this.dataSource.add(new Atlas.data.LineString(convertedData));

      // Create a line layer to render the line to the map.
      this.map.layers.add(new Atlas.layer.LineLayer(this.dataSource, null, {
        strokeColor,
        strokeWidth: 2,
        strokeDashArray: [2, 2]
      }));

      // Create a customized popup.
      this.startTripPopup = new Atlas.Popup({
        content: '<div style="padding:5px 10px; color:white; text-align:center; border-radius: 0px;">' +
                      '<span style="font-weight:600;">Start Trip</span><br>' + startTime +
                  '</div>',
        position: convertedData[0],
        fillColor: '#172A3F',
        pixelOffset: [0, -10],
        closeButton: false
      });

      if (activityStatus !== 'live') {

        let tripEndReasonText = '';
        if (activityStatus === 'failed' && tripEndReason !== null) {
          tripEndReasonText = '<span style="font-weight:600;">' + tripEndReason + '</span><br>';
        }
        // Create a customized popup.
        this.endTripPopup = new Atlas.Popup({
          content: '<div style="padding:5px 10px; color:white; text-align:center; border-radius: 0px;">' +
                        tripEndReasonText +
                        '<span style="font-weight:600;">Trip End</span><br>' + endTime +
                   '</div>',
          position: convertedData[convertedData.length - 1],
          fillColor: '#172A3F',
          pixelOffset: endTripPopupPixelOffset,
          closeButton: false
        });
      }
      // Create a point feature and add it to the data source.
      const startPoint = new Atlas.data.Feature(new Atlas.data.Point(convertedData[0]), {
        icon: tripStartIcon,
        anchor: 'center'
      });
      this.dataSource.add(startPoint);

      const startPointSymbolLayer = new Atlas.layer.SymbolLayer(this.dataSource, null, {
        iconOptions: {
          // Pass in the id of the custom icon that was loaded into the map resources.
          image: ['get', 'icon'],
          anchor: ['get', 'anchor'],
          // Optionally scale the size of the icon.
          size: 1,
          offset: [0, 0]
        }
      });
      // Add a layer for rendering point data as symbols.
      this.map.layers.add(startPointSymbolLayer);

      // Create a point feature and add it to the data source.
      const endPoint = new Atlas.data.Feature(new Atlas.data.Point(convertedData[convertedData.length - 1]), {
        icon: tripEndIcon,
        anchor: tripEndIconAnchor
      });
      this.dataSource.add(endPoint);

      const endPointSymbolLayer = new Atlas.layer.SymbolLayer(this.dataSource, null, {
        iconOptions: {
          // Pass in the id of the custom icon that was loaded into the map resources.
          image: ['get', 'icon'],
          anchor: ['get', 'anchor'],
          // Optionally scale the size of the icon.
          size: 1,
          offset: [0, 0]
        }
      });
      // Add a layer for rendering point data as symbols.
      this.map.layers.add(endPointSymbolLayer);

      if (activityStatus === 'live') {
        this.showLiveTracking();
      }

      this.map.events.add('click', startPointSymbolLayer, () => {
        if (this.startTripPopup.isOpen()) {
          this.startTripPopup.close();
        } else {
          this.startTripPopup.open(this.map);
        }
      });

      if (activityStatus !== 'live') {
        this.map.events.add('click', endPointSymbolLayer, () => {
          if (this.endTripPopup.isOpen()) {
            this.endTripPopup.close();
          } else {
            this.endTripPopup.open(this.map);
          }
        });
      }
    });
  }

  convertLatLongToLongLat(geoJSONData: any) {
    const result = [];
    let north = geoJSONData[0][0];
    let south = geoJSONData[0][0];
    let east = geoJSONData[0][1];
    let west = geoJSONData[0][1];

    geoJSONData.forEach(element => {
      result.push([element[1], element[0]]);

      if (element[0] > north) {
        north = element[0];
      }
      if (element[0] < south) {
        south = element[0];
      }
      if (element[1] > east) {
        east = element[1];
      }
      if (element[1] < west) {
        west = element[1];
      }
    });
    this.setMapBounds([west, south, east, north]);
    return result;
  }

  setMapBounds(mapBounds) {
    this.map.setCamera({
      bounds: mapBounds,
      padding: 100,
      type: 'fly'
    });
  }

  log(event: boolean, activity: any) {
    if (event === true) {
      console.log(activity);
      let distanceCoveredInPercent = null;
      let tripEndTime = null;
      let tripEndReason = null;

      if (activity.status.toLowerCase() === 'failed') {
        distanceCoveredInPercent = Math.round(((activity.usage / activity.estimatedUsage) * 100));
        if (activity.eventInfo.length > 0) {
          tripEndTime = activity.eventInfo[activity.eventInfo.length - 1].occuredAt;
          tripEndReason = activity.eventInfo[activity.eventInfo.length - 1].title;
        }
      } else {
        tripEndTime = activity.endTime;
      }

      if (this.startTripPopup && this.startTripPopup.isOpen()) {
        this.startTripPopup.close();
      }
      if (this.endTripPopup && this.endTripPopup.isOpen()) {
        this.endTripPopup.close();
      }

      this.plotRoute(activity.courseInfo.routeGeometry, activity.status.toLowerCase(), distanceCoveredInPercent,
                     this.getConvertedDateTime(activity.startTime), this.getConvertedDateTime(tripEndTime), tripEndReason
                    );
      this.setExpandedTripDetails(activity);

      if (activity.status.toLowerCase() !== 'live') {
        if (this.interval) {
          clearInterval(this.interval);
        }
        if (this.trackingApiSubscription) {
          this.trackingApiSubscription.unsubscribe();
        }
      }

    }
  }

  onResized(event) {
    this.map.resize();
  }

  showLiveTracking() {
    this.trackingApiSubscription = this.getTrackingResponse().subscribe(response => {
      // console.log('tracking response', response);
      this.trackingResponse = response[0];
      const longitude = Number(JSON.parse(this.trackingResponse.location).longitude);
      const latitude = Number(JSON.parse(this.trackingResponse.location).latitude);

      this.lng = longitude;
      this.lat = latitude;

      const dataSource = new Atlas.source.DataSource(null, {
        cluster: false,

        // The radius in pixels to cluster points together.
        // clusterRadius: 50,
      });
      this.map.sources.add(dataSource);

      this.liveVehicle = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
        icon: 'blue-vehicle-icon',
      }));

      dataSource.add([this.liveVehicle]);

      this.symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'liveVehicleSymbol', {
        iconOptions: {
          image: ['get', 'icon'],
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
        // filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.

      });
      this.map.layers.add([
        this.symbolLayer
      ]);
      this.updateMarker();
    });
  }

  /**
   * Updates marker
   */
  updateMarker() {
    this.interval = setInterval(() => {

      this.trackingApiSubscription = this.getTrackingResponse().subscribe((response) => {
        this.trackingResponse = response[0];
        // console.log('tracking response', this.trackingResponse);
        let index = 0;

        const longitude = Number(JSON.parse(this.trackingResponse.location).longitude);
        const latitude = Number(JSON.parse(this.trackingResponse.location).latitude);

        this.i = 0;
        const numDeltas = 100;
        this.deltaLat = (latitude - this.lat) / numDeltas;
        this.deltaLng = (longitude - this.lng) / numDeltas;

        this.moveMarker();
        index++;
      });
    }, 5000);
  }

  moveMarker() {
    this.lat += this.deltaLat;
    this.lng += this.deltaLng;
    // console.log('lng, lat ' + this.lng + ' ' + this.lat);
    this.liveVehicle.setCoordinates([this.lng, this.lat]);

    if (this.i !== 100) {
      this.i++;
      setTimeout(() => {
        this.moveMarker();
      }, 50);
    }
  }

  getTrackingResponse() {
    // const payload: VehicleIdFromDeviceId = { vehicle_ids: [this.vehicleId] };
    // return this.trackingService.getLiveLatitudelongitudeOfTheDevice_1(payload);
    // console.log('tracking api');
    const payload: Array<number> = [Number(this.vehicleId)];
    return this.telemetryResourceService.trackUsingPOST(payload);
  }

  getConvertedDateTime(dateTime: any) {
    if (dateTime !== null) {
      return this.timeZoneService.UTCtoLocalTimeZoneCustomFormatString(dateTime, 'dd MMMM HH:mm');
    } else {
      return '';
    }
  }

  getEventCount(eventInfo: any[], title: string) {
    let eventCount = 0;
    eventInfo.forEach((event: any) => {
      if (event.title.toLowerCase() === title) {
        eventCount++;
      }
    });
    return eventCount;
  }

  getStopsDuration(eventInfo: any[]) {
    let stopDuration = 0;
    eventInfo.forEach((event: any) => {
      if (event.title.toLowerCase() === 'stop') {
        stopDuration = stopDuration + event.duration;
      }
    });
    const n = new Date(0, 0);
    n.setSeconds(+stopDuration * 60 * 60);
    return n.toTimeString().slice(0, 8);

    // If you only want hours and minutes (hh:mm)
    // n.setMinutes(+stopDuration * 60);
    // return n.toTimeString().slice(0, 5);
  }

  setExpandedTripDetails(tripData: any) {
    this.expandedTripDetails['status'] = tripData.status;
    this.expandedTripDetails['totalDistance'] = tripData.estimatedUsage;
    this.expandedTripDetails['distanceCovered'] = tripData.usage;
    this.expandedTripDetails['usageUnit'] = tripData.usageUnit;
    this.expandedTripDetails['startLocation'] = tripData.courseInfo.startLocation.name;
    this.expandedTripDetails['startTime'] = this.getConvertedDateTime(tripData.startTime);
    this.expandedTripDetails['endLocation'] = tripData.courseInfo.endLocation.name;
    this.expandedTripDetails['endTime'] = this.getConvertedDateTime(tripData.endTime);

    if (tripData.status.toLowerCase() === 'failed' && tripData.eventInfo.length > 0) {
      this.expandedTripDetails['endTime'] = this.getConvertedDateTime(tripData.eventInfo[tripData.eventInfo.length - 1].occuredAt);
    }

    this.expandedTripDetails['distanceCoveredInPercent'] = (tripData.usage / tripData.estimatedUsage) * 100;
    this.expandedTripDetails['distanceRemainingInPercent'] = 100 - this.expandedTripDetails['distanceCoveredInPercent'];
  }

  calculateLeft(distanceCoveredInPercent, extraPadding?: number) {
    if (extraPadding === undefined) {
      return 'calc(' + distanceCoveredInPercent + '% - 12px)';
    } else {
      return 'calc(' + distanceCoveredInPercent + '% - ' + extraPadding + 'px)';
    }
  }

  getAssetIconByAssetId(vehicleId) {
    this.assetIconSubscription = this.vehicleResourceService.getVehicleUsingGET(vehicleId).
    subscribe((response) => {
      const assetIconResponse: any = response[0];
      console.log(assetIconResponse);
      if (assetIconResponse.tags && assetIconResponse.tags.images.length > 0) {
        console.log(assetIconResponse.tags.images[0]);
        this.assetIconUrl = assetIconResponse.tags.images[0];
      } else {
        this.assetIconUrl = 'assets/img/icon/truck-circle.svg';
      }
    }, (error) => {
      console.log(error);
      this.assetIconUrl = 'assets/img/icon/truck-circle.svg';
    });
  }

  updateImgUrl(event: any) {
    console.log('img error event');
    this.assetIconUrl = 'assets/img/icon/truck-circle.svg';
  }

  @HostListener('window:beforeunload')
  ngOnDestroy() {
    if (this.vehicleSubscription) {
      this.vehicleSubscription.unsubscribe();
    }
    if (this.vehicleActivitySubscription) {
      this.vehicleActivitySubscription.unsubscribe();
    }
    if (this.assetIconSubscription) {
      this.assetIconSubscription.unsubscribe();
    }
    if (this.interval) {
      clearInterval(this.interval);
    }
    if (this.trackingApiSubscription) {
      this.trackingApiSubscription.unsubscribe();
    }
  }
}
