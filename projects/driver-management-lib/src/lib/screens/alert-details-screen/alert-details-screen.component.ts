import { AfterViewInit, ChangeDetectionStrategy, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService, PaginationComponent } from 'common-lib';
import * as Atlas from 'azure-maps-control';
import { DriverScoreControllerService } from 'api-lib';
declare let FullscreenControl;


@Component({
  selector: 'lib-alert-details-screen',
  templateUrl: './alert-details-screen.component.html',
  styleUrls: ['./alert-details-screen.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class AlertDetailsScreenComponent implements OnInit, OnChanges {

  @Input() driverId: number;
  dataSourceForSort = [];
  isDesc: boolean = false;
  isListView: boolean = true;
  CURR_PAGE = 1;
  PAGES = 0;
  selectedPageSize = 10;
  pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];
  paginatedRows = [[]];
  colorArray = ['red', 'yellow', 'orange'];
  alertsMap: Atlas.Map;
  defaultMapZoom = 4;
  mapCenterLat: any;
  mapCenterLng: any;
  markerLocations = [];
  alertDataSource = []
  alertsDisplayedColumns: string[] = ['DRIVER_MANAGEMENT.DASHBOARD.ALERTS', 'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION', 'DRIVER_MANAGEMENT.DASHBOARD.DATE_TIME', 'DRIVER_MANAGEMENT.DASHBOARD.INFORMATION', ' '];


  constructor(
    private driverScoreControllerService: DriverScoreControllerService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.getAlertData();
  }

  ngOnInit(): void {
  }

  getAlertData() {
    this.driverScoreControllerService.getAllAlertsByDriverUsingGET(this.driverId).subscribe(res => {
      this.createTableArr(res);
      this.createMapArr(res);
    });
  }

  createTableArr(res) {
    this.alertDataSource = res.alertDetails.map(ele => {
      return {
        'DRIVER_MANAGEMENT.DASHBOARD.ALERTS': ele.alert,
        'DRIVER_MANAGEMENT.DASHBOARD.VEHICLE_REGISTRATION': ele.registrationNumber,
        'DRIVER_MANAGEMENT.DASHBOARD.DATE_TIME': ele.dateTime,
        'DRIVER_MANAGEMENT.DASHBOARD.INFORMATION': ele.information
      }
    })
    this.createPagination();
  }

  createMapArr(res) {
    this.markerLocations = res.alertDetails.map(ele => {
      return {
        coordinates: [parseFloat(ele.location['lng']), parseFloat(ele.location['lat'])],
        color: this.colorArray[Math.floor(Math.random() * this.colorArray.length)],
      }
    });
  }

  createPagination() {
    if (this.alertDataSource.length) {
      this.paginatedRows = PaginationComponent.processPages(this.alertDataSource, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    } else {
      this.paginatedRows = [[]];
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    }

  }

  afterSelectingPageSize(event) {
    this.selectedPageSize = event.value;
    this.createPagination();
  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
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

  loadAlertsMap() {
    this.alertsMap = new Atlas.Map('alertsMap', {
      center: this.markerLocations[0].coordinates,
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
    let markerClass='red-marker';
    this.markerLocations.forEach(location => {
      if (location.color=='yellow') {
        markerClass='inactive-marker';
      }
      else if(location.color=='orange')
      {
        markerClass='orange-marker';
      }
      this.alertsMap.markers.add(new Atlas.HtmlMarker({
        htmlContent: `<div><div class='pin ${markerClass}'></div><div class='pulse'></div></div>`,
        position: location.coordinates,
        pixelOffset: [5, -18]
      }));
    })

  }

}
