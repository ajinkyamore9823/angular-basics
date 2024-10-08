import {  Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DriverScoreControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasService from 'azure-maps-rest';

@Component({
  selector: 'lib-trips-details-screen',
  templateUrl: './trips-details-screen.component.html',
  styleUrls: ['./trips-details-screen.component.scss']
})
export class TripsDetailsScreenComponent implements OnInit, OnChanges {

  totalTrips: any = [];

  listOptions = {
    sortKeys: ['tripName', 'vehicle'],
    list: [],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };

  displayedTrips: any = [];
  tripsMap: Atlas.Map;

  selectedTripId;
  selectedVehicle: any = {};
  searchText = '';
  selectedTrip;
  displayedColumns: string[] = ['reportName', 'generatedOn', 'sms', 'email', 'notification', 'download'];
  @Input() driverId: number;
  userPreDistance = '';

  constructor(private driverScoreControllerService: DriverScoreControllerService, private translate: TranslateService) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.getTripDetailsByDriver()
  }

  ngOnInit(): void { }



  getTripDetailsByDriver() {
    this.displayedTrips = [];
    this.listOptions.list = [];
    this.selectedTrip = null;
    this.totalTrips = [];

    this.driverScoreControllerService.getAllTripsByDriverIdUsingGET(this.driverId).subscribe(res => {
      this.userPreDistance = res.userPrefUnitDistance || res.systemDefaultUnitDistance;
      const distanceUnit = this.userPreDistance === 'miles' ? 
          this.translate.instant('DRIVER_MANAGEMENT.DRIVER_HISTORY.MILES') : 
          this.translate.instant('DRIVER_MANAGEMENT.DRIVER_HISTORY.KM');
      if(res.trackingTripDetails.length){
        this.totalTrips = res.trackingTripDetails.map(ele => {
          return {
            tripId: ele.trackingSessionId,
            tripName: 'Trip_' + ele.trackingSessionId,
            distance: ele.distance + ' ' + distanceUnit,
            vehicle: ele.registrationNumber,
            vin: ele.vin,
            location : ele.location
          }
        });
  
        this.selectedTrip =  this.totalTrips[0];
        this.selectedTripId = this.selectedTrip.tripId;
        this.displayedTrips = [...this.totalTrips];
        this.listOptions.list = [...this.totalTrips];
        this.generateTripChart();
      }
      

    });
  }

  onSelectItem(event) {
    console.log(event);
  }

  filterDataOnSearch({ search, value }) {
    if (search === "") {
      this.displayedTrips = this.totalTrips;
    }
    else {
      this.displayedTrips = value;
    }
  }

  getTripDetails(tripId: string) {
    this.selectedTripId = tripId;
    this.selectedTrip = this.displayedTrips.filter(ele => ele.tripId === this.selectedTripId)[0];
    this.generateTripChart();
  }

  /*
    // jscpd:ignore-start
  */
  generateTripChart() {

    let that = this;

    setTimeout(() => {
      let locationLength = this.selectedTrip.location.length;
      let tripStartPoint = [this.selectedTrip.location[0].longitude, this.selectedTrip.location[0].latitude];
      let tripEndPoint = [this.selectedTrip.location[locationLength-1].longitude, this.selectedTrip.location[locationLength-1].latitude]
      that.tripsMap = new Atlas.Map('tripsMap', {
        center: tripStartPoint,
        zoom: 7,
        language: 'en-US',
        view: 'Auto',
        keyboardInteraction: true,
        showFeedbackLink: false,
        autoResize: true,
        authOptions: {
          authType: Atlas.AuthenticationType.subscriptionKey,
          subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
        }
      });

      //Use MapControlCredential to share authentication between a map control and the service module.
      let pipeline = AtlasService.MapsURL.newPipeline(new AtlasService.MapControlCredential(that.tripsMap));

      //Construct the RouteURL object
      let routeURL = new AtlasService.RouteURL(pipeline);

      //Wait until the map resources are ready.
      that.tripsMap.events.add('ready', function () {
        let datasource = new Atlas.source.DataSource();
        that.tripsMap.sources.add(datasource);

        //Create the GeoJSON objects which represent the start and end points of the route.
        let startPoint = new Atlas.data.Feature(new Atlas.data.Point(tripStartPoint),
          {
            // title: "Pune",
            icon: "pin-blue"
          });

        let endPoint = new Atlas.data.Feature(new Atlas.data.Point(tripEndPoint),
          {
            // title: "Pune",
            icon: "pin-round-blue"
          });

        //Add the data to the data source.
        datasource.add([startPoint, endPoint]);

        //Create a layer for rendering the route line under the road labels.
        that.tripsMap.layers.add(new Atlas.layer.LineLayer(datasource, null, {
          strokeColor: '#2272B9',
          strokeWidth: 5,
          lineJoin: 'round',
          lineCap: 'round'
        }), 'labels');

        //Create a layer for rendering the start and end points of the route as symbols.
        that.tripsMap.layers.add(new Atlas.layer.SymbolLayer(datasource, null, {
          iconOptions: {
            image: ['get', 'icon'],
            allowOverlap: true,
            ignorePlacement: true
          },
          textOptions: {
            textField: ['get', 'title'],
            offset: [0, 1.2]
          },
          filter: ['any', ['==', ['geometry-type'], 'Point'], ['==', ['geometry-type'], 'MultiPoint']] //Only render Point or MultiPoints in this layer.
        }));

        //Get the coordnates of the start and end points.
        let coordinates = [
          startPoint.geometry.coordinates,
          endPoint.geometry.coordinates
        ];

        //Calculate a route.
        routeURL.calculateRouteDirections(AtlasService.Aborter.timeout(10000), coordinates).then((directions) => {
          //Get the route data as GeoJSON and add it to the data source.
          let data = directions.geojson.getFeatures();
          datasource.add(data);
        });
      });

    }, 10)


  }
  /*
    // jscpd:ignore-end
  */

}
