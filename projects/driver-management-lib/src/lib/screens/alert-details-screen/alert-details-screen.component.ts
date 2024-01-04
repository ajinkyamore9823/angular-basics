import { AfterViewInit, ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService, PaginationComponent } from 'common-lib';
import * as Atlas from 'azure-maps-control';
declare let FullscreenControl;


@Component({
  selector: 'lib-alert-details-screen',
  templateUrl: './alert-details-screen.component.html',
  styleUrls: ['./alert-details-screen.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class AlertDetailsScreenComponent implements OnInit, AfterViewInit {

  @Input() driverId: number;
  dataSourceForSort = [];
  isDesc: boolean = false;
  isListView: boolean = true;
  CURR_PAGE = 1;
  PAGES = 1;
  PER_PAGE = 10;
  alertsMap: Atlas.Map;
  defaultMapZoom = 4;
  mapCenterLat: any;
  mapCenterLng: any;
  markerLocations = [{
    coordinates: [-100, 20],
    color: 'red'
  },
  {
    coordinates: [-103, 24],
    color: 'yellow'
  },
  {
    coordinates: [-105, 22],
    color: 'yellow'
  },
  {
    coordinates: [-98, 18],
    color: 'orange'
  },
  {
    coordinates: [-99.34, 20.56],
    color: 'orange'
  },
  {
    coordinates: [-102, 20.56],
    color: 'orange'
  },
  {
    coordinates: [-102, 19.56],
    color: 'yellow'
  },
  {
    coordinates: [-101, 20.56],
    color: 'orange'
  },
  {
    coordinates: [-103, 23.56],
    color: 'orange'
  },
  {
    coordinates: [-99.34, 25.56],
    color: 'orange'
  }
  ]
  alertstDataSource = new MatTableDataSource<any>([
    { ALERT: 'Geofence Exit', 'VEHICLE REGISTRATION': 'CHA-DU-01-100010', 'DATE TIME': '2021-01-01 10:00', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Geofence Entry', 'VEHICLE REGISTRATION': 'CHA-1AC-169', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Overspeeding', 'VEHICLE REGISTRATION': 'CHA-DU-01-100010', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Geofence Exit', 'VEHICLE REGISTRATION': 'CHA-1AC-169', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Excessive Idling', 'VEHICLE REGISTRATION': 'CHA-1AA-041', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'High Average Speed', 'VEHICLE REGISTRATION': 'CHA-1AA-041', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Low Energy', 'VEHICLE REGISTRATION': 'CHA-1AC-199', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Overspeeding', 'VEHICLE REGISTRATION': 'CHA-1AC-199', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Geofence Entry', 'VEHICLE REGISTRATION': 'CHA-1AA-041', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },
    { ALERT: 'Geofence Exit', 'VEHICLE REGISTRATION': 'CHA-1AC-169', 'DATE TIME': '2021-01-02 15:30', INFORMATION: 'Unplanned exit of vehicle from geofence' },

  ]);
  alertsDisplayedColumns: string[] = ['ALERT', 'VEHICLE REGISTRATION', 'DATE TIME', 'INFORMATION', ' '];
  constructor(
    private intercom: IntercomService,
  ) { }

  ngOnInit(): void {
  }

  sort(property) {
    this.isDesc = !this.isDesc; //change the direction      
    // this.column = property;      
    let direction = this.isDesc ? 1 : -1;
    if (property == 'Start Time' || property === 'End Time') {
      this.dataSourceForSort.sort((a, b) => {
        let aDate = new Date(a[property]).toISOString();
        let bDate = new Date(b[property]).toISOString();
        if (direction === -1) {
          return bDate.localeCompare(aDate);
        } else {
          return aDate.localeCompare(bDate);
        }
      });
    } else {
      this.dataSourceForSort.sort(function (a, b) {
        if (a[property] < b[property]) {
          return -1 * direction;
        }
        else if (a[property] > b[property]) {
          return 1 * direction;
        }
        else {
          return 0;
        }
      });
    }
    // console.log("sort",this.dataSourceForSort)      
    this.dataSourceForSort = [...this.dataSourceForSort]
    this.dataSourceForSort = PaginationComponent.processPages(this.dataSourceForSort, this.PAGES, this.PER_PAGE)
  }

  mouseEnter(e) {

  }
  mouseLeave(e) {

  }
  toggleView() {
    this.isListView = !this.isListView;
    if (!this.isListView) {
      setTimeout(() => {
        this.loadAlertsMap();
      }, 1500);
    }
    else {
      this.alertsMap.clear();
    }
  }
  ngAfterViewInit(): void {

  }

  loadAlertsMap() {
    this.alertsMap = new Atlas.Map('alertsMap', {
      center: [-100, 21],
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      zoom: 6,
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    });
    this.alertsMap.events.add('load', () => {
      //Construct a zoom control and add it to the map.
      this.alertsMap.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomRight
      });
      this.alertsMap.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomRight
      });
    });
    this.alertsMap.events.add('ready', () => {
      this.loadTestData();
    });
  }

  loadTestData() {

    //Create a HTML marker and add it to the map.
    this.markerLocations.forEach(location => {
      this.alertsMap.markers.add(new Atlas.HtmlMarker({
        htmlContent: `<div><div class='pin' style="background:${location.color}"></div><div class='pulse'></div></div>`,
        position: location.coordinates,
        pixelOffset: [5, -18]
      }));
    })

  }

}
