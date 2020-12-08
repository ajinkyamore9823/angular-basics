import { Component, OnInit, OnDestroy } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import { CryptoServiceService, TimeZoneService } from 'common-lib';
import { VehicleResourceService, TrackingService, VehicleIdFromDeviceId, AssetSummaryResourceService } from 'api-lib';
import { element } from 'protractor';
import { AuthenticationService } from 'authentication-lib';

declare let FullscreenControl;

@Component({
  selector: 'app-dashboard-map',
  templateUrl: './dashboard-map.component.html',
  styleUrls: ['./dashboard-map.component.scss']
})
export class DashboardMapComponent implements OnInit, OnDestroy {
  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  vehicleListSubscription: any;
  totalVehicleCount = 0;
  selectedVehicleIds: any[];
  marker: any[];
  popup: any;
  trackingData: any;
  lng: any = [];
  lat: any = [];
  point = [];
  symbolLayer: any = [];
  filterCardOpen = false;
  healthyVehicleCount: any;
  warningVehicleCount: any;
  faultsVehicleCount: any;
  offlineVehicleCount: any;
  vehiclesData: any;

  allChecked: any;
  healthyChecked: any;
  warningChecked: any;
  faultsChecked: any;
  offlineChecked: any;
  selectedVehicles: any;
  firstFlag: boolean;
  apiSubscription: any;
  interval: NodeJS.Timer;
  mapRefreshInterval: any;
  activeVehicleCount: any;
  inactiveVehicleCount: any;
  theme: any;
  isMapCenterUpdated = false;
  regionsData: any;
  isComponentDestroying = false;

  constructor(private cryptoService: CryptoServiceService, private vehicleResourceService: VehicleResourceService,
              private timeZoneService: TimeZoneService, private authService: AuthenticationService,
              private trackingService: TrackingService, private assetSummaryResourceService: AssetSummaryResourceService) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;

    this.mapKey = cryptoService.decryptData(localStorage.getItem('config')).mapKey;
    this.mapCenter = cryptoService.decryptData(localStorage.getItem('config')).mapCenter;
    this.mapRefreshInterval = cryptoService.decryptData(localStorage.getItem('config')).dashboardMapRefreshRate;
   }

  ngOnInit() {
    if (localStorage.getItem('regionsData') !== null) {
      this.regionsData = this.cryptoService.decryptData(localStorage.getItem('regionsData'));
      console.log('regionsData from local storage', this.regionsData);

      this.mapCenter = [Number(this.regionsData.centroids.longitude), Number(this.regionsData.centroids.latitude)];
      this.firstFlag = false;
      this.loadMap();
    } else {
      const langKey = this.authService.userDTO.langKey;
      // const langKey = 'IN-EN'; // Temporarily hard coded this value
      this.authService.getUserRegions(langKey).subscribe(data => {
        this.regionsData = data;
        console.log('regionsData from service', this.regionsData);
        localStorage.setItem('regionsData', this.cryptoService.encryptData(data));

        this.mapCenter = [Number(this.regionsData.centroids.longitude), Number(this.regionsData.centroids.latitude)];
        this.firstFlag = false;
        this.loadMap();
      }, (error) => {
        console.log(error);
        this.firstFlag = false;
        this.loadMap();
      });
    }

    this.getMapVehicles().then((response: any) => {
      this.calculateLegendCounts(response);
      this.vehiclesData = response;
      this.selectedVehicles = this.vehiclesData;
      if (this.firstFlag === true) {
        this.addMarker();
      } else {
        this.firstFlag = true;
      }
    });
  }

  loadMap() {
    this.map = new Atlas.Map('myMap', {
      center: this.mapCenter,
      zoom: 3,
      language: 'en-US',
      view: 'Auto',
      keyboardInteraction: true,
      showFeedbackLink: false,
      autoResize: true,
      // style: 'grayscale_light',
      authOptions: {
        authType: Atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: this.mapKey
      }
    });

    this.map.events.add('load', () => {

      this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/bluevehicle.svg');
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/greenvehicle.svg');
      this.map.imageSprite.add('yellow-vehicle-icon', 'assets/img/icon/yellowvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/redvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/greyvehicle.svg');

      this.popup = new Atlas.Popup({
        pixelOffset: [0, 0],
        closeButton: true
      });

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

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
    }), {
      position: Atlas.ControlPosition.BottomLeft
    });

      if (this.firstFlag === true) {
        this.addMarker();
      } else {
        this.firstFlag = true;
      }
      this.setIntervalForApiCall();
    });
  }

  addMarker() {
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,

      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);

    this.selectedVehicles.forEach(vehicle => {
      if (vehicle.trackingInfo !== null) {
        const longitude = vehicle.trackingInfo.longitude;
        const latitude = vehicle.trackingInfo.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = 'blue-vehicle-icon';
        if (vehicle.offline === true) {
          iconName = 'grey-vehicle-icon';
          if (vehicle.warning === true && this.warningChecked === true && this.faultsChecked !== true && this.offlineChecked !== true) {
            iconName = 'yellow-vehicle-icon';
          }
          if (vehicle.faults === true && this.faultsChecked === true && this.offlineChecked !== true) {
            iconName = 'red-vehicle-icon';
          }
        } else if (vehicle.faults === true) {
          iconName = 'red-vehicle-icon';
          if (vehicle.warning === true && this.warningChecked === true && this.faultsChecked !== true && this.offlineChecked !== true) {
            iconName = 'yellow-vehicle-icon';
          }
        } else if (vehicle.warning === true) {
          iconName = 'yellow-vehicle-icon';
        } else if (vehicle.healthy === true) {
          iconName = 'green-vehicle-icon';
        }

        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: vehicle.assetId,
          icon: iconName
        }));
        // Add the point to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor;
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    } else {
      clusterColor = '#23036A';
    }
    // Create a bubble layer for rendering clustered data points.
    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
      radius: 20,
      color: clusterColor,
      strokeWidth: 0,
      filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
    });

    const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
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

    if (this.map.layers.getLayerById('icon-marker')) {
      this.map.layers.remove('icon-marker');
    }
    if (this.map.layers.getLayerById('symbol-layer')) {
      this.map.layers.remove('symbol-layer');
    }
    if (this.map.layers.getLayerById('cluster-bubble')) {
      this.map.layers.remove('cluster-bubble');
    }

    // Add a layer for rendering point data as symbols.
    this.map.layers.add([
      clusterBubbleLayer,
      // Create a symbol layer to render the count of locations in a cluster.
      new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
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

    this.popupControl(symbolLayer);

    if (this.isMapCenterUpdated === false) {
      this.updateMapCenter();
    }
  }

  /**
   * Updates map center
   */
  updateMapCenter() {
    this.isMapCenterUpdated = true;
    if (this.lng.length > 1) {
      const mapBounds = this.calculateBounds();
      this.map.setCamera({
        bounds: mapBounds,
        padding: 125,
        duration: 200,
        type: 'fly'
      });
    } else if (this.lng.length === 1) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }

  calculateBounds() {
    const vehiclesWithTrackingInfo = this.vehiclesData.filter(item => item.trackingInfo !== null);

    let north = vehiclesWithTrackingInfo[0].trackingInfo.latitude;
    let south = vehiclesWithTrackingInfo[0].trackingInfo.latitude;
    let east = vehiclesWithTrackingInfo[0].trackingInfo.longitude;
    let west = vehiclesWithTrackingInfo[0].trackingInfo.longitude;

    vehiclesWithTrackingInfo.forEach(element => {
      if (element.trackingInfo.latitude > north) {
        north = element.trackingInfo.latitude;
      }
      if (element.trackingInfo.latitude < south) {
        south = element.trackingInfo.latitude;
      }
      if (element.trackingInfo.longitude > east) {
        east = element.trackingInfo.longitude;
      }
      if (element.trackingInfo.longitude < west) {
        west = element.trackingInfo.longitude;
      }
    });

    return [west, south, east, north];
  }

  setIntervalForApiCall() {
    if (this.isComponentDestroying === false) {
      this.interval = setInterval(() => {
        this.getMapVehicles().then((response: any) => {
          this.calculateLegendCounts(response);
          this.vehiclesData = response;
          this.checkboxChanged('event');
        });
      }, this.mapRefreshInterval * 1000);
    }
  }

  /**
   * controls popup
   * @param symbolLayer symbol layer of marker
   * @param index index representing the marker
   */
  popupControl(symbolLayer) {

    this.map.events.add('click', symbolLayer, (e) => {
      this.markerHovered(e);
    });

    // this.map.events.add('mouseenter', symbolLayer, (e) => {
    //   this.markerHovered(e);
    // });
    // this.map.events.add('mouseover', symbolLayer, (e) => {
    //   this.markerHovered(e);
    // });
    // this.map.events.add('mouseleave', symbolLayer, () => {
    //   this.hidePopup();
    // });
  }


  onResized(event) {
    this.map.resize();
  }

  getMapVehicles() {
    if (this.apiSubscription) {
      this.apiSubscription.unsubscribe();
    }
    return new Promise((resolve, reject) => {
      this.apiSubscription = this.assetSummaryResourceService.getAssetSummaryUsingGET().subscribe((data) => {
        // console.log('map data', data);
        resolve(data);
      },
      (error) => {
        console.log('error', error);
        reject(error);
      });
    });
  }

  calculateLegendCounts(data) {
    this.totalVehicleCount = data.length;
    this.healthyVehicleCount = data.filter(item => item.healthy === true).length;
    this.warningVehicleCount = data.filter(item => item.warning === true).length;
    this.faultsVehicleCount = data.filter(item => item.faults === true).length;
    this.offlineVehicleCount = data.filter(item => item.offline === true).length;
    this.activeVehicleCount = data.filter(item => item.vehicleInfo.isActive === true).length;
    this.inactiveVehicleCount = data.filter(item => item.vehicleInfo.isActive === false).length;

    this.setCountsInLocalStorage();
  }

  setCountsInLocalStorage() {
    const countsObject = {
      allVehicleCount: this.totalVehicleCount,
      healthyCount: this.healthyVehicleCount,
      maintenanceCount: this.warningVehicleCount,
      faultsCount: this.faultsVehicleCount,
      offlineCount: this.offlineVehicleCount,
      activeCount: this.activeVehicleCount,
      inactiveCount: this.inactiveVehicleCount
    };
    localStorage.setItem('vehicleStatesCount', this.cryptoService.encryptData(countsObject));
  }

  /**
   * Methods initiates when mouse hovers on vehicle marker
   * @param e hover event
   */
  markerHovered(e) {
    this.hidePopup();
    console.log('markerHovered');
    try {
      // if (!this.popup.isOpen()) {
        let content;
        // let marker = e.target;
        const index = e.shapes[0].getProperties().id;

        const vehicle = this.vehiclesData.filter(item => item.assetId === index);
        // console.log('vehicle', vehicle);
        let maintenanceDate;
        if (vehicle[0].maintenanceInfo !== null) {
          maintenanceDate = this.calcMaintenanceDate(vehicle[0].maintenanceInfo.nextSeviceDate);
        } else {
          maintenanceDate = '-';
        }
        const time = vehicle[0].trackingInfo.receivedTime.split(' ');
        const formattedTime = this.timeZoneService.UTCtoLocalTimeZoneCustomString(time[0] + ' ' + time[1]);
        let activeStatus;
        let vehicleType = '-';
        if (vehicle[0].vehicleInfo && vehicle[0].vehicleInfo.tblVehicleType) {
          vehicleType = vehicle[0].vehicleInfo.tblVehicleType.vehicleType;
        }
        if (vehicle[0].vehicleInfo && vehicle[0].vehicleInfo.isActive === true) {
          activeStatus = '<span class="dot-active" style="margin-top:6px; width:6px; height:6px;"></span>';
        } else {
          activeStatus = '<span class="dot-inactive" style="margin-top:6px; width:6px; height:6px;"></span>';
        }
        const speed = vehicle[0].trackingInfo.speed ? vehicle[0].trackingInfo.speed + ' kmph' : '-';
        content = '<div class="map-popup">' +
        '<div style="display:inline-flex;">' + activeStatus +
        '<div style="color: #172A3F;font-size: 12px;font-weight: 500;letter-spacing: 0; margin-left:5px;"><b>'
        + vehicle[0].vehicleInfo.registrationNo +
        '</b><br>' + vehicleType +
        // '<span class="icon-cross" style="color: #DE350B; font-size: 14px; cursor: pointer; z-index: 1;"></span>' +
        '</div></div>' +
        '<div style="border-bottom: 1px solid #ccc; margin:5px -15px;"></div>' +
        '<table>' +
        '  ' +
        '  <tr class="table-row">' +
        '    <td style="color: #172A3F;font-size: 11px;font-weight: 500;letter-spacing: 0;">' +
        '    	<b>No. of Faults</b>' +
        '    	<br>' + vehicle[0].dtcInfo.length +
        '    </td>' +
        '    <td style="color: #172A3F;font-size: 11px;font-weight: 500;letter-spacing: 0;">' +
        '    	<b>Maintenance Date</b>' +
        '    	<br>' + maintenanceDate +
        '    </td>' +
        '  </tr>' +
        '  <tr class="table-row">' +
        '    <td style="color: #172A3F;font-size: 11px;font-weight: 500;letter-spacing: 0;">' +
        '    	<b>Average Speed</b>' +
        '    	<br>' + speed +
        '    </td>' +
        '    <td style="color: #172A3F;font-size: 11px;font-weight: 500;letter-spacing: 0;">' +
        '    	<b>Last Updated</b>' +
        '    	<br>' + formattedTime +
        '    </td>' +
        '  </tr>' +
        '</table>';

        let additionalText;
        if (vehicle[0].healthy === true) {
          additionalText = '';
        } else {
          if (vehicle[0].dtcInfo && vehicle[0].dtcInfo.length === 1) {
            additionalText =     '<div style="border-bottom: 1px solid #ccc; margin:5px -15px;"></div>' +
            '<div style="color:red;">' +
            '<div style="display:flex; flex-direction:row; font-size: 12px; line-height: 18px;">' +
            '<span class="icon-alert" style="font-size: 30px; margin-right: 5px; margin-top: 3px;"></span>' +
            '<span style="white-space: normal;"><b>' + vehicle[0].dtcInfo[0].faultCode + '</b> <br>' +
            vehicle[0].dtcInfo[0].description + '</span>' +
            '</div>' +
            '</div>';
          } else if (vehicle[0].dtcInfo && vehicle[0].dtcInfo.length > 1) {
            additionalText =     '<div style="border-bottom: 1px solid #ccc; margin:5px -15px;"></div>' +
            '<div style="color:red;">' +
            '<div style="display:flex; flex-direction:row; font-size: 12px; line-height: 18px;">' +
            '<span class="icon-alert" style="font-size: 30px; margin-right: 10px; margin-top: 3px;"></span>' +
            '<span style="white-space: normal;"><b>' + vehicle[0].dtcInfo[0].faultCode + '</b> <br>' +
            vehicle[0].dtcInfo[0].description + '</span>' +
            '</div>' +
            '</div>' +
            '<div style="color:red; margin-top:10px;">' +
            '<div style="display:flex; flex-direction:row; font-size: 12px; line-height: 18px;">' +
            /* '<span class="icon-alert" style="font-size: 30px; margin-right: 5px; margin-top: 3px;"></span>' + */ 
            '<span style="white-space: normal; padding-left: 40px;"><b>' + vehicle[0].dtcInfo[1].faultCode + '</b> <br>' +
            vehicle[0].dtcInfo[1].description + '</span>' +
            '</div>' +
            '</div>';
          } else {
            additionalText = '';
          }
        }

        let warningText = '';
        if (vehicle[0].warning === true) {
          warningText = '<div style="border-bottom: 1px solid #ccc; margin:5px -15px;"></div>' +
                        '<div style="display: flex; align-items: center; color:#FFAB00; padding: 3px 0px 5px 0px;">' +
                        '<span class="icon-alert" style="font-size: 30px; margin-right: 5px;"></span>' +
                        '<span> Maintenance Overdue</span>' +
                        '</div>';
        }

        const viewProfileButton = '<div style="border-bottom: 1px solid #ccc; margin:5px -10px;"></div>' +
              '<div style="text-align:center;"><a href="#/screens/dashboard/vehicle-profile/vehicle-activity?vehicleId='+ vehicle[0].assetId + '"><button style="height: 38px;width: 107px;border: 1.5px solid #23036A;border-radius: 4px;background-color: #FFFFFF; color:#23036A; margin-top:5px;">View Profile</button></a></div>';

        content = content + additionalText + warningText + '</div>' + viewProfileButton;
        // $('.icon-cross').on('click', () => {this.popup.close();});
        // Update the content and position of the popup.
        this.popup.setOptions({
          content: '<div style="padding:10px;">' + content + '</div>',
          // position: marker.position
          position: [vehicle[0].trackingInfo.longitude, vehicle[0].trackingInfo.latitude]
        });

        // Open the popup.
        this.popup.open(this.map);
      // }
    } catch (e) {
      console.log(e);
    }
  }

  /**
   * Hides popup
   */
  hidePopup() {
    if (this.popup) {
      this.popup.close();
    }
  }

  closeFilterPopup() {
    this.filterCardOpen = false;
  }

  checkboxChanged(event) {
    if (this.offlineChecked !== true && this.faultsChecked !== true && this.warningChecked !== true && this.healthyChecked !== true) {
      this.selectedVehicles = this.vehiclesData;
    } else if (this.allChecked === true) {
      this.selectedVehicles = this.vehiclesData;
    } else {
      this.selectedVehicles = [];
      // console.log('in else', this.selectedVehicles);
      this.vehiclesData.forEach(vehicle => {
        if (this.offlineChecked === true && vehicle.offline === true) {
          this.selectedVehicles.push(vehicle);
        }
        if (this.faultsChecked === true && vehicle.faults === true) {
          const index = this.selectedVehicles.findIndex(item => item.assetId === vehicle.assetId);
          if (index === -1) {
            this.selectedVehicles.push(vehicle);
          }
        }
        if (this.warningChecked === true && vehicle.warning === true) {
          const index = this.selectedVehicles.findIndex(item => item.assetId === vehicle.assetId);
          if (index === -1) {
            this.selectedVehicles.push(vehicle);
          }
        }
        if (this.healthyChecked === true && vehicle.healthy === true) {
          const index = this.selectedVehicles.findIndex(item => item.assetId === vehicle.assetId);
          if (index === -1) {
            this.selectedVehicles.push(vehicle);
          }
          console.log('healthy', this.selectedVehicles);
        }
      });

    }

    // this.hidePopup();
    // console.log('selected vehicles ', this.selectedVehicles);
    // console.log('layers', this.map.layers.getLayers());
    if (this.selectedVehicles.length === 0) {
      if (this.map.layers.getLayerById('cluster-bubble')) {
        this.map.layers.remove('cluster-bubble');
      }
      if (this.map.layers.getLayerById('symbol-layer')) {
        this.map.layers.remove('symbol-layer');
      }
      if (this.map.layers.getLayerById('icon-marker')) {
        this.map.layers.remove('icon-marker');
      }
    }
    this.addMarker();
  }

  calcMaintenanceDate(maintenanceDate) {
    const date = maintenanceDate.split('T');
    const splitDate = date[0].split('-');
    return splitDate[2] + '/' + splitDate[1] + '/' + splitDate[0];
  }

  ngOnDestroy() {
    this.isComponentDestroying = true;
    if (this.apiSubscription) {
      this.apiSubscription.unsubscribe();
    }
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  updateAllComplete() {
    this.allChecked = this.healthyChecked && this.warningChecked && this.faultsChecked && this.offlineChecked;
    this.hidePopup();
    this.checkboxChanged('');
  }

  setAll(completed: boolean) {
    this.allChecked = completed;

    this.healthyChecked = completed;
    this.warningChecked = completed;
    this.faultsChecked = completed;
    this.offlineChecked = completed;
    this.hidePopup();
    this.checkboxChanged('');
  }
}
