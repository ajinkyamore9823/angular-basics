import { Component, OnInit, ViewChild } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import { TrackVehicleControllerService, TripSessionControllerService, VehicleResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import * as _moment from 'moment';

const moment = _moment;

declare let FullscreenControl;
@Component({
  selector: 'lib-trip-details',
  templateUrl: './trip-details.component.html',
  styleUrls: ['./trip-details.component.scss']
})
export class TripDetailsComponent implements OnInit {

  DISTANCE_IN_KM = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_KM';
  DISTANCE_IN_MILES = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_MILES';
  AVG_SPEED_KPH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_KPH';
  AVG_SPEED_MPH = 'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_MPH';

  component: {};
  public getIntercomService(): IntercomService {
    return this.intercom;
  }
  rows = [];
  routeArr = [];
  trackingSessionId: any;
  fromDate: any = '';
  toDate: any;
  selectedTrip: any = {};
  selectedTripDetails: any = {};
  content = [];
  map: Atlas.Map;
  geoFenceMap: Atlas.Map;
  listOptions = {
    sortKeys: ['vehicleFriendlyName', 'tripName'],
    sortLabels: ['Trips', 'Total'],
    list: [],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };
  activeSlide = 'Overview';

  // public tripSessionControllerService: TripSessionControllerService ,
  @ViewChild('chart') chart: any;

  constructor(private router: Router,
    public tripSessionControllerService: TripSessionControllerService,
    public vehicleResourceService: VehicleResourceService,
    public trackVehicleControllerService: TrackVehicleControllerService,
    private intercom: IntercomService,) { 
      this.userPreDistance = this.intercom.getPersist('unit_distance');
    }

  mainContentOptions = {
    tabs: ['ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.OVERVIEW'],
  };

  public view: any[] = [900, 400];
  public showXAxis = true;
  public showYAxis = true;
  public gradient = true;
  public showLegend = false;
  public showXAxisLabel = true;
  public xAxisLabel = "GPS Data Packet";
  public showYAxisLabel = true;
  public yAxisLabel = "Speed";
  public graphDataChart: any[];
  public colorScheme = {
    domain: ['rgb(18,122, 202, 0.4)', '#A10A28', '#C7B42C', '#AAAAAA']
  };
  fSpeedArr = [];
  speedArr: any = [];
  displayUnitDistance: string;
  dispalyUnitVolume : string;
  userPreDistance = '';


  afterTabSelected(label) {
    this.activeSlide = label;

    // if (label === 'Driver Scoring') {
    //   // this.intercom.setPersist('selectedDriver', driverDisplayList[0]);
    // this.router.navigate(['/screens/driver-mgmt/driver-details']);
    // }
  }


  ngOnInit(): void {
    this.intercom.setSelectedModule('trip-mgmt11');
    this.selectedTrip = this.intercom.getPersist('selectedVehicle');
    console.log("get", this.intercom.getPersist('selectedVehicle'))
    this.getToFromDates('month');
    console.log("checked", this.selectedTrip)
    console.log("selectedtripget", this.selectedTrip)
    console.log("refreshh")
    setTimeout(() => {
      // this.loadVehicleLocationMap();
    }, 500);

    this.tripSessionControllerService.getAllTrackingSessionsUsingGET().subscribe((resp: any) => {
      // console.log("response", resp);

      // this.selectedTrip = resp[0]
      // console.log("respon", this.selectedTrip);

      this.intercom.setPersist('selectedVehicle1', this.selectedTrip)
      this.listOptions = {
        ...this.listOptions,
        list: resp
      }
    });
  }

  // loadMap(vehicleId, selectedTripDetails) {
  //   // console.log("selected trip 11", vehicleId)
  //   // console.log("selected trip *****", selectedTripDetails.trackingSessionId)
  //   // console.log("tracking3", this.trackingSessionId)
  //   this.trackVehicleControllerService.getAllLocationsForVehicleSessionUsingGET(selectedTripDetails.trackingSessionId, vehicleId).subscribe(response => {
  //     console.log('SELECTED TRIP LOCATIONS===>', response);
  //     this.routeArr = response;


  //     setTimeout(() => {

  //       this.map = new Atlas.Map('geoFenceMap', {
  //         center: [11.267991, 44.514372],
  //         zoom: 15,
  //         language: 'en-US',
  //         view: 'Auto',
  //         keyboardInteraction: true,
  //         showFeedbackLink: false,
  //         autoResize: true,
  //         authOptions: {
  //           authType: Atlas.AuthenticationType.subscriptionKey,
  //           subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
  //         },
  //         getToken: function (resolve, reject, map) {
  //           //URL to your authentication service that retrieves an Azure Active Directory Token.
  //           var tokenServiceUrl = "https://azuremapscodesamples.azurewebsites.net/Common/TokenService.ashx";

  //           fetch(tokenServiceUrl).then(r => r.text()).then(token => resolve(token));
  //         }
  //       });

  //       this.map.events.add('load', () => {
  //         this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
  //         this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
  //         this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
  //         this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');



  //         // setTimeout(() => {
  //         let vaControls = this.map.controls.getControls();
  //         this.map.controls.remove(vaControls);
  //         setTimeout(() => {
  //           this.map.controls.add(new Atlas.control.ZoomControl(), {
  //             position: Atlas.ControlPosition.BottomLeft
  //           });
  //           this.map.controls.add(new FullscreenControl({
  //             style: 'auto'
  //           }), {
  //             position: Atlas.ControlPosition.BottomLeft
  //           });
  //         }, 50);

  //         let dataSource = new Atlas.source.DataSource();
  //         this.map.sources.add(dataSource);


  //         let length = this.routeArr.length / 10;
  //         let chunk = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0])
  //         // this.speedArr = this.spliceIntoChunks([...this.routeArr], chunk);
  //         // this.getEventGraphArr();
  //         // this.speedArr = this.getEventGraphArr()                                            
  //         // this.speedArr =  this.test();
  //         console.log('5555555', this.speedArr);
  //         this.getSpeedPoint(this.routeArr);
  //         let c = [];
  //         this.routeArr.forEach((item, i) => {
  //           c.push([item.longitude, item.latitude])
  //         })
  //         /* Create pins to represent the start and end point of the route and add them to the map2*/
  //         var startPoint = new Atlas.data.Point([c[0][0], c[0][1]]);
  //         var startPin = new Atlas.data.Feature(startPoint, {
  //           // title: "Pune",
  //           icon: "pin-round-blue"
  //         });
  //         var destinationPoint = new Atlas.data.Point([c[c.length - 1][0], c[c.length - 1][1]]);
  //         var destinationPin = new Atlas.data.Feature(destinationPoint, {
  //           // title: "Mumbai", 
  //           icon: "pin-blue"
  //         });

  //         //Add the data to the data source.
  //         dataSource.add([startPin, destinationPin]);
  //         dataSource.add(new Atlas.data.LineString(c));
  //         //Add a layer for rendering the route lines and have it render under the map2 labels.
  //         this.map.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
  //           strokeColor: '#2272B9',
  //           strokeWidth: 5,
  //           lineJoin: 'round',
  //           lineCap: 'round'
  //         }), 'labels');

  //         this.map.layers.add(new Atlas.layer.SymbolLayer(dataSource, null, {
  //           iconOptions: {
  //             image: 'pin-round-blue',
  //             allowOverlap: true
  //           },
  //           textOptions: {
  //             textField: ['get', 'title'],
  //             offset: [0, 1.2]
  //           },
  //           filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] //Only render Point or MultiPoints in this layer.
  //         }));

  //         var swLon = Math.min(
  //           c[0][0],
  //           c[c.length - 1][0]
  //         );
  //         var swLat = Math.min(
  //           c[0][1],
  //           c[c.length - 1][1]
  //         );
  //         var neLon = Math.max(
  //           c[0][0],
  //           c[c.length - 1][0]
  //         );
  //         var neLat = Math.max(
  //           c[0][1],
  //           c[c.length - 1][1]
  //         );
  //         this.map.setCamera({
  //           bounds: [swLon, swLat, neLon, neLat],
  //           padding: 35
  //         });

  //         /* Send a request to the route API */
  //         var url = "https://atlas.microsoft.com/route/directions/json?";
  //         url += "&api-version=1.0&subscription-key=c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M";
  //         url +=
  //           "&query=" +
  //           c[0][1] +
  //           "," +
  //           c[0][0] +
  //           ":" +
  //           c[c.length - 1][1] +
  //           "," +
  //           c[c.length - 1][0];
  //       });
  //     }, 100)
  //   })
  // }
  loadMap(vehicleId, selectedTripDetails) {
    this.fSpeedArr = [];
    this.trackVehicleControllerService.getAllLocationsForVehicleSessionUsingGET(selectedTripDetails.trackingSessionId, vehicleId).subscribe(response => {
      console.log('SELECTED TRIP LOCATIONS===>', response);
      this.routeArr = response;
      // else {
        setTimeout(() => {

          this.map = new Atlas.Map('geoFenceMap', {
            center: [11.267991, 44.514372],
            zoom: 15,
            language: 'en-US',
            view: 'Auto',
            keyboardInteraction: true,
            showFeedbackLink: false,
            autoResize: true,
            authOptions: {
              authType: Atlas.AuthenticationType.subscriptionKey,
              subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
            },
            getToken: function (resolve, reject, map) {
              //URL to your authentication service that retrieves an Azure Active Directory Token.
              var tokenServiceUrl = "https://azuremapscodesamples.azurewebsites.net/Common/TokenService.ashx";

              fetch(tokenServiceUrl).then(r => r.text()).then(token => resolve(token));
            }
          });

          this.map.events.add('load', () => {
            this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
            this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
            this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
            this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');



            // setTimeout(() => {
            let vaControls = this.map.controls.getControls();
            this.map.controls.remove(vaControls);
            setTimeout(() => {
              this.map.controls.add(new Atlas.control.ZoomControl(), {
                position: Atlas.ControlPosition.BottomLeft
              });
              this.map.controls.add(new FullscreenControl({
                style: 'auto'
              }), {
                position: Atlas.ControlPosition.BottomLeft
              });
            }, 50);

            let dataSource = new Atlas.source.DataSource();
            this.map.sources.add(dataSource);


            let length = this.routeArr.length / 10;
            let chunk = Number.isInteger(length) ? length : parseInt((`${length}`).split('.')[0])
            // this.speedArr = this.spliceIntoChunks([...this.routeArr], chunk);
            // this.getEventGraphArr();
            // this.speedArr = this.getEventGraphArr()                                            
            // this.speedArr =  this.test();
            console.log('5555555', this.speedArr);
            this.getSpeedPoint(this.routeArr);
            let c = [];
            this.routeArr.forEach((item, i) => {
              c.push([item.longitude, item.latitude])
            })
            /* Create pins to represent the start and end point of the route and add them to the map2*/
            var startPoint = new Atlas.data.Point([c[0][0], c[0][1]]);
            var startPin = new Atlas.data.Feature(startPoint, {
              // title: "Pune",
              icon: "pin-round-blue"
            });
            var destinationPoint = new Atlas.data.Point([c[c.length - 1][0], c[c.length - 1][1]]);
            var destinationPin = new Atlas.data.Feature(destinationPoint, {
              // title: "Mumbai", 
              icon: "pin-blue"
            });

            //Add the data to the data source.
            dataSource.add([startPin, destinationPin]);
            dataSource.add(new Atlas.data.LineString(c));
            //Add a layer for rendering the route lines and have it render under the map2 labels.
            this.map.layers.add(new Atlas.layer.LineLayer(dataSource, null, {
              strokeColor: '#2272B9',
              strokeWidth: 5,
              lineJoin: 'round',
              lineCap: 'round'
            }), 'labels');

            this.map.layers.add(new Atlas.layer.SymbolLayer(dataSource, null, {
              iconOptions: {
                image: 'pin-round-blue',
                allowOverlap: true
              },
              textOptions: {
                textField: ['get', 'title'],
                offset: [0, 1.2]
              },
              filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] //Only render Point or MultiPoints in this layer.
            }));

            var swLon = Math.min(
              c[0][0],
              c[c.length - 1][0]
            );
            var swLat = Math.min(
              c[0][1],
              c[c.length - 1][1]
            );
            var neLon = Math.max(
              c[0][0],
              c[c.length - 1][0]
            );
            var neLat = Math.max(
              c[0][1],
              c[c.length - 1][1]
            );
            this.map.setCamera({
              bounds: [swLon, swLat, neLon, neLat],
              padding: 35
            });

            /* Send a request to the route API */
            var url = "https://atlas.microsoft.com/route/directions/json?";
            url += "&api-version=1.0&subscription-key=c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M";
            url +=
              "&query=" +
              c[0][1] +
              "," +
              c[0][0] +
              ":" +
              c[c.length - 1][1] +
              "," +
              c[c.length - 1][0];

            /*Process request*/
            // fetch(url, {
            //   // headers: {
            //   //   "Authorization" : "c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M", //+ this.map.authentication.getToken(),
            //   //   "x-ms-client-id" : "35267128-0f1e-41de-aa97-f7a7ec8c2dbd"
            //   // } 
            // }).then(function (response) {
            //   return response.json();
            // }).then(function (res) {
            //   var route = res.routes[0];
            //   //create an array to store the coordinates of each turn
            //   var routeCoordinates = [];
            //   for (var legIndex = 0; legIndex < route.legs.length; legIndex++) {
            //     var leg = route.legs[legIndex];
            //     var legCoordinates = leg.points.map(function (point) {
            //       return [point.longitude, point.latitude];
            //     });
            //     //add each turn coordinate to the array
            //     routeCoordinates = routeCoordinates.concat(c);
            //   }
            //   /*add route line to the dataSource*/
            //   dataSource.add(new Atlas.data.Feature(new Atlas.data.LineString(routeCoordinates)));
            // });
            this.showDots(this.chart)

            // }, 50);
            this.rows = [{
              ...this.selectedTrip
            }];

            // this.addMarker();
          });
        }, 100)
      // }
    }, (err) => {
      console.log(err);
      this.routeArr = [];
      // NO_LOCATION_DATA_FOUND_FOR_VEHICLE
    });
  }

  showDots(chart) {
    let index = 0;
    const paths = chart.chartElement.nativeElement.getElementsByClassName(
      'area-series'
    );
    const color = chart.chartElement.nativeElement.getElementsByClassName(
      'area-series'
    );

    for (let path of paths) {
      const chrtColor = color[index].getAttribute('ng-reflect-fill');
      const pathElement = path.getElementsByTagName('path')[0];
      const pathAttributes = {
        'marker-start': `url(#dot${index})`,
        'marker-mid': `url(#dot${index})`,
        'marker-end': `url(#dot${index})`
      };
      this.createMarker(chart, chrtColor, index);
      this.setAttributes(pathElement, pathAttributes);
      index += 1;
    }
  }

  createMarker(chart, color, index) {
    const svg = chart.chartElement.nativeElement.getElementsByTagName('svg');
    var marker = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'marker'
    );
    var circle = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'circle'
    );
    svg[0].getElementsByTagName('defs')[0].append(marker);
    marker.append(circle);
    const m = svg[0].getElementsByTagName('marker')[0];
    const c = svg[0].getElementsByTagName('circle')[0];

    const markerAttributes = {
      id: `dot${index}`,
      viewBox: '0 0 10 10',
      refX: 5,
      refY: 5,
      markerWidth: 5,
      markerHeight: 5
    };

    const circleAttributes = {
      cx: 5,
      cy: 5,
      r: 5,
      fill: '#C1D82F',
      stroke: '#127ACA',

    };
    m.append(circle);

    this.setAttributes(m, markerAttributes);
    this.setAttributes(c, circleAttributes);
  }
  setAttributes(element, attributes) {
    for (const key in attributes) {
      element.setAttribute(key, attributes[key]);
    }
  }

  getToFromDates(timeSpan) {

    if (timeSpan === 'month' || timeSpan === 'week') {
      const from_date = moment().utc().startOf(timeSpan);

      this.fromDate = from_date.format('YYYY-MM-DD HH:mm:ss');
      this.toDate = moment().utc().format('YYYY-MM-DD 00:00:00');
    } else {
      this.fromDate = moment().utc().format('YYYY-MM-DD 00:00:00');
      this.toDate = moment().utc().format('YYYY-MM-DD HH:mm:ss');
    }
    console.log(this.fromDate, this.toDate);
  }
  uptoTwoDecimalData(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
  }


  onSelectItem(event) {
    if (event && event.vehicleId) {
      console.log("event.vehicleId", event.vehicleId)
      this.vehicleResourceService.getVehicleUsingGET(event.vehicleId).subscribe(response => {
        console.log("ressss1", response)
        // if (this.topicSubscription != undefined) {
        //   this.unSubscribeLiveLocation();
        // }
        this.selectedTrip = response[0];
        this.getTripSessions();

        //   this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
        //   this.PAGES = this.paginatedContent.length;
        console.log(response, this);
        // this.getTripSessions();

        // this.subscribeToVehicleLocation();
        this.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET(this.selectedTrip.vin).subscribe(respd => {
          console.log("checj", respd)
          // this.selectedVehicle.friendlyName = respd.friendlyName;
          // this.selectedVehicle.licenceNo = respd.licenceNo

        });

      })
    }
  }

  getTripSessions() {
    console.log("selected", this.selectedTrip)
    let vehicleId = this.selectedTrip.vehicleId;
    console.log("evenvehicleId", vehicleId)
    this.trackVehicleControllerService.getTrackingSessionsForVehicleUsingGET(vehicleId, null, null, null, null, null).subscribe(response => {
      console.log('trip sessions', response);
      this.displayUnitDistance = response.content[0]?.displayUnitDistance || 'km';
      this.dispalyUnitVolume = response.content[0]?.dispalyUnitVolume || 'Litres';
      if(this.userPreDistance === 'miles') {
      this.content = response.content.map(x => {
        return {
          'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_MILES': this.uptoTwoDecimalData(x.distance),
          'Duration in Hrs': x.durationHours,
          'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_MPH': x.avgSpeed,
          'trackingSessionId': x.trackingSessionId,
          'Status': x.sessionStatus,
          'Start Time': moment(x.sessionStartedAt).format('MMM D, YYYY, h:mm:ss a'),//x.sessionStartedAt,
          'End Time': moment(x.sessionEndedAt).format('MMM D, YYYY, h:mm:ss a'),
          'FuelConsumption': this.uptoTwoDecimalData(x.fuelConsumption),
          'Alerts': x.alerts,
          'Driver Name': x.driverName,
          'Overall trip score': x.tripScore,
          'DriverId': x.driverId,
          'MaxSpeed': x.maxSpeed
        };
      });
    } else {
      this.content = response.content.map(x => {
        return {
          'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DISTANCE_IN_KM': this.uptoTwoDecimalData(x.distance),
          'Duration in Hrs': x.durationHours,
          'ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.AVG_SPEED_KPH': x.avgSpeed,
          'trackingSessionId': x.trackingSessionId,
          'Status': x.sessionStatus,
          'Start Time': moment(x.sessionStartedAt).format('MMM D, YYYY, h:mm:ss a'),//x.sessionStartedAt,
          'End Time': moment(x.sessionEndedAt).format('MMM D, YYYY, h:mm:ss a'),
          'FuelConsumption': this.uptoTwoDecimalData(x.fuelConsumption),
          'Alerts': x.alerts,
          'Driver Name': x.driverName,
          'Overall trip score': x.tripScore,
          'DriverId': x.driverId,
          'MaxSpeed': x.maxSpeed
        };
      });
    }
      this.selectedTripDetails = this.content;
      console.log("tracking1", this.selectedTripDetails)
      // let trackingSessionId = ;
      this.loadMap(vehicleId, this.selectedTripDetails);

      let driverId = this.selectedTripDetails.DriverId
      console.log("ttt", driverId)
      this.intercom.setPersist('selectedTripDetails', this.selectedTripDetails);
    })
  }

  redirectToDriverscoreScreen() {
    this.router.navigate(['/screens/driver-mgmt/driver-details']);
  }

  getSpeedPoint(arr) {
    // this.fSpeedArr = [];
    let p = []
    arr.forEach((element, i) => {
      p.push({
        value: element.speed,//element[element.length - 1].speed,
        name: i + 1
      })
      // {...element[element.length-1],
      //     index: i+1}
    });
    this.fSpeedArr = [{
      "name": this.selectedTrip.vehicleId,
      "series": p
    }]
    console.log('!!!!!!!!!!!!!!!', this.fSpeedArr)
  }
}
