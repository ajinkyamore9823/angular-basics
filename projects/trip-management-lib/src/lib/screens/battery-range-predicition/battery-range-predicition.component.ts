import { Component, OnInit, ViewChild } from '@angular/core';
import { IntercomService } from 'common-lib';
import { BatteryRangeControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as atlas from 'azure-maps-rest';
import { Map, AuthenticationType, HtmlMarker } from 'azure-maps-control';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { of } from 'rxjs';
import * as Highcharts from 'highcharts';
import * as moment_ from 'moment';
import { TranslateService } from '@ngx-translate/core';
const moment = moment_;

declare var require: any;
const More = require('highcharts/highcharts-more');
More(Highcharts);

@Component({
  selector: 'lib-battery-range-predicition',
  templateUrl: './battery-range-predicition.component.html',
  styleUrls: ['./battery-range-predicition.component.scss']
})
export class BatteryRangePredicitionComponent implements OnInit {

  EV_RANGE_PREDECTION_TITLE = 'DATA_SCIENCE.EV_RANGE_PREDECTION.EV_RANGE_PREDECTION_TITLE';
  DISTANCE_TRAVELLED_KM = 'DATA_SCIENCE.EV_RANGE_PREDECTION.DISTANCE_TRAVELLED_KM';
  REMAINING_RANGE_KM = 'DATA_SCIENCE.EV_RANGE_PREDECTION.REMAINING_RANGE_KM';
  REMAINING_RANGE_MILES = 'DATA_SCIENCE.EV_RANGE_PREDECTION.REMAINING_RANGE_MILES';
  START_TIME = 'DATA_SCIENCE.EV_RANGE_PREDECTION.START_TIME';
  END_TIME = 'DATA_SCIENCE.EV_RANGE_PREDECTION.END_TIME';
  LATITUDE = 'DATA_SCIENCE.EV_RANGE_PREDECTION.LATITUDE';
  LONGITUDE = 'DATA_SCIENCE.EV_RANGE_PREDECTION.LONGITUDE';
  KM = 'DATA_SCIENCE.EV_RANGE_PREDECTION.KM';
  MILES = 'DATA_SCIENCE.EV_RANGE_PREDECTION.MILES';

  xaxis: any;
  yaxis: any;
  options: any;
  longValue: any;
  latValue: any;
  startTime: any;
  endTime: any;
  startendmark = [];
  map: Atlas.Map;
  mapKey = '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA';
  vinlist: any;
  selectedVin: any;
  dataResponse: any;
  geofenceRadius: string;
  startPoint: { longitude: number, latitude: number };
  endPoint: { longitude: number, latitude: number };
  currentLocation: { name: any, latitude: number, longitude: number } = { name: '', latitude: 0, longitude: 0 };
  stopLocations: { longitude: number, latitude: number }[] = [];
  destinationLocation: { name: any, latitude: number, longitude: number } = { name: '', latitude: 0, longitude: 0 };
  activeSlide = 'Battery Range Prediction';
  tripDetailsList = [];
  userPreDistance = '';

  @ViewChild('selectedvin') vinId: any;



  constructor(private intercom: IntercomService,
    private batteryRangeControllerService: BatteryRangeControllerService,
    private http: HttpClient, private translateService: TranslateService) { }

  mainContentOptions = {
    tabs: ['Battery Range Prediction']
  };
  afterTabSelected(label) {
    this.activeSlide = label;
  }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt");
    this.loadMap();
    this.getVin();
  }

  getVin() {
    this.batteryRangeControllerService.getAllVinUsingGET().subscribe((res: any) => {
      this.vinlist = res;
      this.selectedVin = this.vinlist[0].vin;
      if (this.vinId) {
        this.vinId.setValue(this.selectedVin);
      }
      this.onVehicleChange(res[0]);
    });
  }

  formatDate(dateString) {
    return moment(dateString).format('MM-DD-YYYY HH:mm');
  }

/*
    // jscpd:ignore-start
  */
  onVehicleChange(event) {
    let value = event.vin
    this.batteryRangeControllerService.getDetailsOfVinUsingGET(value).subscribe((res: any) => {
      this.tripDetailsList = res.tripDetailsList; 

      this.userPreDistance = res.userPrefUnitDistance || res.systemDefaultUnitDistance;

      this.xaxis = this.tripDetailsList.map(x => parseFloat(x.total_od.toFixed(2)));
      this.yaxis = this.tripDetailsList.map(x => Math.floor(x.est_range));
      this.longValue = this.tripDetailsList.map(x => x.st_lon);
      this.latValue = this.tripDetailsList.map(x => x.st_lat);
      this.startTime = this.tripDetailsList.map(x => this.formatDate(x.st_time));
      this.endTime = this.tripDetailsList.map(x => this.formatDate(x.end_time));

      const startLongitude = this.tripDetailsList[0]['st_lon'];
      const startLatitude = this.tripDetailsList[0]['st_lat'];

      this.dataResponse = this.tripDetailsList[this.tripDetailsList.length - 1];
      const endLongitude = this.dataResponse.en_lon;
      const endLatitude = this.dataResponse.en_lat;

      this.startPoint = { longitude: startLongitude, latitude: startLatitude };
      this.endPoint = { longitude: endLongitude, latitude: endLatitude };
      this.reverseGeocodeLocation(this.startPoint.latitude, this.startPoint.longitude)
        .subscribe((locationName) => {
          this.currentLocation = {
            name: locationName,
            latitude: this.startPoint.latitude,
            longitude: this.startPoint.longitude
          };
        });
      this.reverseGeocodeLocation(this.endPoint.latitude, this.endPoint.longitude).subscribe((endLocationName) => {
        this.destinationLocation = {
          name: endLocationName,
          latitude: this.endPoint.latitude,
          longitude: this.endPoint.longitude
        };
      });
      this.stopLocations = this.tripDetailsList.map(stop => ({
        longitude: stop['st_lon'],
        latitude: stop['st_lat']
      }));
      this.updateGeofenceRadius();
      this.loadMap();
      this.chartinitialize();
    })
  }
  /*
    // jscpd:ignore-end
  */

  reverseGeocodeLocation(latitude: number, longitude: number) {
    const reverseGeocodeUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;

    return this.http.get(reverseGeocodeUrl).pipe(
      map((response: any) => {
        const { city, town, village, state, country } = response.address;
        let locationName = '';

        if (city) {
          locationName += city + ', ';
        } else if (town) {
          locationName += town + ', ';
        } else if (village) {
          locationName += village + ', ';
        }

        if (state) {
          locationName += state + ', ';
        }

        if (country) {
          locationName += country;
        }

        return locationName || 'Unknown Location';
      }),
      catchError(() => {
        return of('Unknown Location');
      })
    );
  }
  
  updateGeofenceRadius() {
    const start = new Atlas.data.Position(this.startPoint.longitude, this.startPoint.latitude);
    const end = new Atlas.data.Position(this.endPoint.longitude, this.endPoint.latitude);
    const distance = Atlas.math.getDistanceTo(start, end);
    const distanceInKm = distance / 1000;
    this.geofenceRadius = this.userPreDistance === 'miles' ? (distanceInKm * 0.621).toFixed(2) + ' miles' : distanceInKm.toFixed(2) + ' kms';
  }

  loadMap() {
    this.map = new Atlas.Map('myMap', {
      zoom: 15,
      view: 'Auto',
      language: 'en-US',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: this.mapKey,
      }
    });
    const zoomControl = new Atlas.control.ZoomControl();
    this.map.controls.add(zoomControl, {
      position: Atlas.ControlPosition.BottomLeft
    });

    this.map.events.add('ready', () => {
      const stopFeatures = [];
      const datasource = new Atlas.source.DataSource();

      const startFeature = new Atlas.data.Feature(new Atlas.data.Point([this.startPoint.longitude, this.startPoint.latitude]), {
        icon: 'pin-blue'
      });
      // stopFeatures.push(startFeature);

      const endFeature = new Atlas.data.Feature(new Atlas.data.Point([this.endPoint.longitude, this.endPoint.latitude]), {
        icon: 'pin-round-blue'
      });
      stopFeatures.push(endFeature);
      datasource.add([startFeature, endFeature]);
      this.reverseGeocodeLocation(this.startPoint.latitude, this.startPoint.longitude).subscribe((startLocationName) => {
        this.currentLocation = {
          name: startLocationName,
          latitude: this.startPoint.latitude,
          longitude: this.startPoint.longitude
        };
      });

      this.reverseGeocodeLocation(this.endPoint.latitude, this.endPoint.longitude).subscribe((endLocationName) => {
        this.destinationLocation = {
          name: endLocationName,
          latitude: this.endPoint.latitude,
          longitude: this.endPoint.longitude
        };
      });

      for (let i = 0; i < this.stopLocations.length - 1; i++) {
        const currentStop = this.stopLocations[i];
        const nextStop = this.stopLocations[i + 1];

        const lineCoordinates = [
          [currentStop.longitude, currentStop.latitude],
          [nextStop.longitude, nextStop.latitude]
        ];
        const lineFeature = new Atlas.data.Feature(new Atlas.data.LineString(lineCoordinates));

        datasource.add([lineFeature]);

        if (i !== 0) { // Skip adding the red circle for the start point
          const stopFeature = new Atlas.data.Feature(new Atlas.data.Point([currentStop.longitude, currentStop.latitude]), {
            icon: 'pin-round-red',
            size: 0.5,
            title: ''
          });

          this.reverseGeocodeLocation(currentStop.latitude, currentStop.longitude).subscribe((locationName) => {
            stopFeature.properties['title'] = locationName;
          });

          stopFeatures.push(stopFeature);
        }
      }
      datasource.add(stopFeatures);

      this.map.setCamera({
        bounds: Atlas.data.BoundingBox.fromData([startFeature, endFeature, ...stopFeatures]),
        padding: 30
      });

      this.map.sources.add(datasource);

      this.map.layers.add(new Atlas.layer.LineLayer(datasource, null, {
        strokeColor: '#2272B9',
        strokeWidth: 5,
        lineJoin: 'round',
        lineCap: 'round'
      }), 'labels');

      this.map.layers.add(new Atlas.layer.SymbolLayer(datasource, null, {
        iconOptions: {
          image: ['get', 'icon'],
          allowOverlap: true,
          size: ['get', 'size']
        },
        textOptions: {
          textField: ['get', 'title'],
          offset: [0, 1.2]
        },
        fadeDuration: 0,
        filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']],
        filterScope: 'pin-round-red'
      }));

      const pipeline = atlas.MapsURL.newPipeline(new atlas.MapControlCredential(this.map));
      const routeURL = new atlas.RouteURL(pipeline);

      const coordinates = [[startFeature.geometry.coordinates[0], startFeature.geometry.coordinates[1]],
      [endFeature.geometry.coordinates[0], endFeature.geometry.coordinates[1]]];

    });
  }


  chartinitialize() {
    const evRangePrediction = this.translateService.instant(this.EV_RANGE_PREDECTION_TITLE);
    const startTime = this.translateService.instant(this.START_TIME);
    const endTime = this.translateService.instant(this.END_TIME);
    const latitude = this.translateService.instant(this.LATITUDE);
    const longitude = this.translateService.instant(this.LONGITUDE);
    let distanceTravelled = '';
    let remainingRange = '';
    if (this.userPreDistance === 'miles') {
      distanceTravelled = this.translateService.instant(this.MILES);
      remainingRange = this.translateService.instant(this.REMAINING_RANGE_MILES);
    } else {
      distanceTravelled = this.translateService.instant(this.KM);
      remainingRange = this.translateService.instant(this.REMAINING_RANGE_KM);
    } 

    this.options = {
      chart: {
        type: 'scatter',
        zoomType: 'xy',
        width: 1750,
        height: 434,
        backgroundColor: '#202B37'
      },
      title: {
        text: evRangePrediction,
        style: {
          color: 'white'
        }
      },
      xAxis: {
        title: {
          text: distanceTravelled,
          style: {
            color: 'white'
          }
        }
      },
      yAxis: {
        title: {
          text: remainingRange,
          style: {
            color: 'white'
          }
        }
      },
      legend: {
        enabled: false // This removes the legend
      },
      plotOptions: {
        line: {
          enableMouseTracking: false, // Disable hover effect for line series
        }
      },
      tooltip: {
        formatter: function () {
          return `${remainingRange}: ${this.y} <br/> ${distanceTravelled}: ${this.x}
          <br/>${startTime}: ${this.point.start_time}<br/>${endTime}: ${this.point.endd_time}
          <br/>${latitude}: ${this.point.lat}<br/>${longitude}: ${this.point.lon}`;
        },
        backgroundColor: 'rgba(0, 0, 0, 0.85',
        style: {
          color: 'white'
        }
      },
      series: [
        {
          name: 'Data',
          type: 'scatter',
          // color: 'rgba(223, 83, 83, .5)',
          marker: {
            radius: 5, // Increase the marker size
            fillColor: 'black', // Set the inner color to black
            lineColor: 'white', // Set the border (line) color to white
            lineWidth: 2 // Set the border (line) width

          },
          // data: this.xaxis.map((x, index) => [x, this.yaxis[index]])
          data: this.xaxis.map((x, index) => ({
            x: x,
            y: this.yaxis[index],
            lat: this.latValue[index],
            lon: this.longValue[index],
            start_time: this.startTime[index],
            endd_time: this.endTime[index],
          })),
          tooltip: {
            enabled: true // Enable the tooltip for the scatter series
          }
        }, {
          name: 'Data',
          type: 'line',
          color: 'rgba(255, 255, 255, 1)', // White color
          lineWidth: 1,
          data: this.xaxis.map((x, index) => [x, this.yaxis[index]])
        },
      ]
    };
    Highcharts.chart('container', this.options);
  }
}
