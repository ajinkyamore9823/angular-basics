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
export class AlertDetailsScreenComponent implements OnInit, AfterViewInit,OnChanges {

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
  alertDataSource = []
  alertsDisplayedColumns: string[] = ['ALERT', 'VEHICLE REGISTRATION', 'DATE TIME', 'INFORMATION', ' '];


  constructor(
    private driverScoreControllerService:DriverScoreControllerService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.getAlertData();
  }

  ngOnInit(): void {
  }

  getAlertData(){
    this.driverScoreControllerService.getAllAlertsByDriverUsingGET(this.driverId).subscribe(res => {
      console.log('getAlertData --------->  ',res);
      this.alertDataSource = res.alertDetails.map(ele => {
        return {
          ALERT:ele.alert,
          'VEHICLE REGISTRATION':ele.registrationNumber,
          'DATE TIME':ele.dateTime,
          INFORMATION:ele.information
        }
      })
      this.createPagination();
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
