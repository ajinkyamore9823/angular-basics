import { AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { DriverScoreControllerService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import * as AtlasService from 'azure-maps-rest';
declare let FullscreenControl;

@Component({
  selector: 'lib-trips-details-screen',
  templateUrl: './trips-details-screen.component.html',
  styleUrls: ['./trips-details-screen.component.scss']
})
export class TripsDetailsScreenComponent implements OnInit, AfterViewInit,OnChanges {

  totalTrips = [
    {
      'tripId': 'T1',
      'tripName': 'Trip_565',
      'distance': '123.25km',
      'vehicle': 'CHA-DU-01-100010'
    },
    {
      'tripId': 'T2',
      'tripName': 'Trip_74',
      'distance': '4.41km',
      'vehicle': 'CHA-1AC-169'
    },
    {
      'tripId': 'T3',
      'tripName': 'Trip_77',
      'distance': '123.57km',
      'vehicle': 'CHA-1AA-041'
    },
    {
      'tripId': 'T4',
      'tripName': 'Trip_158',
      'distance': '0.27km',
      'vehicle': 'CHA-1AC-199'
    },
    {
      'tripId': 'T5',
      'tripName': 'Trip_159',
      'distance': '0.26km',
      'vehicle': 'CHA-1AC-199'
    },
    {
      'tripId': 'T6',
      'tripName': 'Trip_160',
      'distance': '0.35km',
      'vehicle': 'CHA-1AC-199'
    },
    {
      'tripId': 'T7',
      'tripName': 'Trip_161',
      'distance': '10.22km',
      'vehicle': 'CHA-1AC-199'
    },
    
    
  ]

  listOptions = {
    sortKeys: ['tripName', 'vehicle'],
    list: this.totalTrips,
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: true
  };

  displayedTrips = this.totalTrips;
  tripsMap: Atlas.Map;

  selectedTripId = 'T1'
  selectedVehicle: any = {};
  searchText = '';
  displayedColumns: string[] = ['reportName', 'generatedOn', 'sms', 'email', 'notification', 'download'];
  @Input() driverId: number;

  constructor(private driverScoreControllerService: DriverScoreControllerService) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.getTripDetailsByDriver()
  }

  ngOnInit(): void {}

  ngAfterViewInit() {
    this.generateTripChart();
  }

  getTripDetailsByDriver(){ 
    this.driverScoreControllerService.getAllTripsByDriverIdUsingGET(this.driverId).subscribe(res => {
      console.log(res);
      
    })
  }

  onSelectItem(event) {
    console.log(event);
  }

  filterDataOnSearch({ search, value }) {
    if(search === ""){
      this.displayedTrips = this.totalTrips;
    }
    else{
      this.displayedTrips = value;
    }
  }

  getTripDetails(tripId: string) {
    this.selectedTripId = tripId;
  }

  generateTripChart() {

    let that = this;

    setTimeout(() => {
      that.tripsMap = new Atlas.Map('tripsMap', {
        center: [73.51486, 18.79558],
        zoom: 7,
        language: 'en-US',
        view: 'Auto',
        keyboardInteraction: true,
        showFeedbackLink: false,
        autoResize: true,
        authOptions: {
          authType: Atlas.AuthenticationType.subscriptionKey,
          subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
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
        let startPoint = new Atlas.data.Feature(new Atlas.data.Point([73.85413, 18.51456]),
        {
          // title: "Pune",
          icon: "pin-blue"
        });

        let endPoint = new Atlas.data.Feature(new Atlas.data.Point([72.87559, 19.0766]),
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

    }, 1200)


  }

}
