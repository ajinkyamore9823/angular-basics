import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CampaignDataResourceService, DeviceControllerService, FleetResourceService, UserResourceService } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import { IntercomService } from 'common-lib';
import { Subject, Subscription } from 'rxjs';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import { IQuickLinksData } from 'api-lib/model/iQuickLinksData';

declare let FullscreenControl;
@Component({
  selector: 'lib-fleet-overview',
  templateUrl: './fleet-overview.component.html',
  styleUrls: ['./fleet-overview.component.scss']
})
export class FleetOverviewComponent implements OnInit, AfterViewInit, OnDestroy {
  selectedDeviceDetails;
  selectedVehicleLocation: any = {};
  currentDistanceTrips = 0;
  fleetList = [];
  fleetResponse = [];
  @ViewChild('trainedModel', { static: false }) trainModelDropdown: any;
  distanceUserPref;
  vehicleStatusActive = 0;
  vehicleStatusAvailableForDuty = 0;
  vehicleStatusNotAvailable = 0;

  maintenanceUpToDate = 0;
  maintenanceScheduled = 0
  maintenanceDue = 0
  maintenanceOverDue = 0
  deviceTypeOptions: any;
  faultDataList = [];
   /*
    // jscpd:ignore-start
  */
  isAlertsAvailable = false;
  showMenu = false;
  map: any;
  popupRef: any;
  multi: any[];
  multi2: any[];
  multi3: any[];
  fileNameDialogRef: MatDialogRef<ConfirmationPopupComponent>;
  stopPopup: MatDialogRef<ConfirmationPopupComponent>;
  views: any[] = [450, 210];
  @ViewChild('popupTemp') popupTempRef: ElementRef;
  // options
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  animations = true;
  showXAxisLabel: boolean = true;
  /*
    // jscpd:ignore-end
  */
  xAxisLabel: string = 'FLEET_MANAGEMENT.DASHBOARD.TRIP_COUNT_AND_DISTANCE';
  showYAxisLabel: boolean = true;
  yAxisLabel: string = 'FLEET_MANAGEMENT.DASHBOARD.MONTH';
  xAxisLabel1: string = 'FLEET_MANAGEMENT.DASHBOARD.MONTH';
  yAxisLabel1: string = 'FLEET_MANAGEMENT.DASHBOARD.COST_IN_DOLLARS';
  FLEET_OVERVIEW = 'FLEET_MANAGEMENT.DASHBOARD.FLEET_OVERVIEW';
  
  colorScheme1 = {
    domain: ['#CA6A08'],
  };
  colorScheme2 = {
    domain: ['#0096E5'],
  };
  colorScheme = {
    domain: ['#F8B849', '#6D6E70', '#6D6E70'],
  };
  trackingStarted = false;
  showPopup = false;
  commandList = [];

  fleetAnalytics = [];
  lng: any = [];
  lat: any = [];
  rows = [];
  theme: any;
  selectedFleet: any;
  currentDistance = 0;
  currentTrips = 0;
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  quickLinks: IQuickLinksData[] = [];
  component: { source: any[]; }[];
  
  constructor(private campaignDataResourceService: CampaignDataResourceService,
    private deviceController: DeviceControllerService,
    private intercom: IntercomService,
    private dialog: MatDialog,
    private fleetResourceService: FleetResourceService,
    private changeDetectorRef:ChangeDetectorRef,
    private userResourceService: UserResourceService) {

  }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  onClickYes: Subject<any> = new Subject();
  ngOnInit(): void {
    this.initializeModule();
    this.subscribeToDeviceList();
    this.subscribeToSelectedCustomer();
    this.fetchFleetList();
    this.getVehicleMapData();
  }
  
  private initializeModule(): void {
    this.intercom.setSelectedModule('dashboard');
  }
  
  private subscribeToDeviceList(): void {
    this.deviceController.getDeviceListUsingGET().subscribe((resp) => {
      this.intercom.setPersist('selectedDevice', resp);
      this.selectedDeviceDetails = resp;
      setTimeout(() => {
        this.loadMap();
      }, 300);
    });
  }
  
  private subscribeToSelectedCustomer(): void {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data) {
        this.selectedCustomerId = data.customerId;
        this.getQuickLinks();
        this.updateFleetList(data.customerId);
      }
    });
  }
  
  updateFleetList(customerId: string): void {
    if (customerId && this.fleetResponse.length) {
      this.fleetList = this.fleetResponse.filter(ele => ele.customerId === customerId);
      if (!this.fleetList[0]) {
        this.selectedFleet = undefined;
        this.changeDetectorRef.detectChanges();
        this.trainModelDropdown.resetLabel();
        this.refreshAllData();
      } else {
        this.selectedFleet = this.fleetList[0];
        this.changeDetectorRef.detectChanges();
        this.trainModelDropdown.setValue(this.selectedFleet.fleetName);
        this.getAllGraphData();
      }
    }
  }
  
  private fetchFleetList(): void {
    this.getFleetList();
  }
  // ngOnInit(): void {
  //   this.intercom.setSelectedModule('dashboard');

  //   this.onClickYes.subscribe(data => {
  //   });

  //   this.deviceController.getDeviceListUsingGET()
  //     .subscribe((resp) => {
  //       this.intercom.setPersist('selectedDevice', resp)
  //       this.selectedDeviceDetails = resp;

  //       setTimeout(() => {
  //         this.loadMap();
  //       }, 300);
  //     })
  //   // this.openStopConfirmPopup()
  //   // To-Do - Remove unwanted code
  //   // let currentYear: number = new Date().getFullYear();
  //   // this.campaignDataResourceService.getCampaignSummaryGraphUsingGET(currentYear).subscribe(resp => {
  //   //   this.processCampaignGraphResponse(resp);
  //   // });


  //   this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
  //     if (data) {
  //       this.selectedCustomerId = data.customerId;
  //       this.getQuickLinks();
  //     }
  //     if (data && this.fleetResponse.length) {
  //       this.fleetList = this.fleetResponse.filter(ele => ele.customerId === data.customerId);
  //       if (!this.fleetList[0]) {
  //         this.selectedFleet = undefined;
  //         this.changeDetectorRef.detectChanges();
  //         this.trainModelDropdown.resetLabel();
  //         this.refreshAllData();
  //       } else {
  //         this.selectedFleet = this.fleetList[0];
  //         this.changeDetectorRef.detectChanges();
  //         this.trainModelDropdown.setValue(this.selectedFleet.fleetName);
  //         this.getAllGraphData()
  //       }

  //     }
  //   });

  //   this.getFleetList();

  // }

  getQuickLinks() {
    this.userResourceService.getQuickLinksUsingGET().subscribe(
      response => {
        this.quickLinks=response;
      }
    );
  }

  getFleetList() {
    this.fleetResourceService.getAllFleetDetailsUsingGET().subscribe(res => {
      this.fleetResponse = res;
      res.sort((p1, p2) => (p1.fleetName > p2.fleetName) ? 1 : (p1.fleetName < p2.fleetName) ? -1 : 0)
      this.fleetList = this.fleetResponse.filter(ele => ele.customerId === this.selectedCustomerId);

      if (!this.fleetList[0]) {
        this.changeDetectorRef.detectChanges();
        this.trainModelDropdown.resetLabel();
      } else {
        this.selectedFleet = this.fleetList[0];
        this.changeDetectorRef.detectChanges();
        this.trainModelDropdown.setValue(this.selectedFleet.fleetName);
        this.getAllGraphData()
      }

    })
  }

  /*
    // jscpd:ignore-start
  */
  openConfirmPopup() {
    this.fileNameDialogRef = this.dialog.open(ConfirmationPopupComponent, {
      data: {
        title: 'Start Tracking',
        message: 'Do you want to track the selected device? Please click yes to proceed.',
        subText: 'Tracking will be stopped after 12 hours.',
        popupType: 'start'
      }
    });
    this.fileNameDialogRef.afterClosed().subscribe((res) => {
      if (res.popupType === 'start') {
        this.showSuccessStart();
      } else if (res.popupType === 'stop') {
        this.showSuccessStop();
        this.fileNameDialogRef.close();
        // this.popupTempRef.nativeElement.style.visibility = 'hidden';
      }
    })

  }
  /*
    // jscpd:ignore-end
  */

  /*
    // jscpd:ignore-start
  */
  openStopConfirmPopup() {
    this.stopPopup = this.dialog.open(ConfirmationPopupComponent, {
      data: {
        title: 'Stop Tracking',
        message: 'Do you want to stop the tracking? Please click yes to proceed.',
        popupType: 'stop'
      }
    });
    this.stopPopup.afterClosed().subscribe((res) => {
      if (res.popupType === 'start') {
        this.showSuccessStart();
      } else if (res.popupType === 'stop') {
        this.showSuccessStop();
        this.stopPopup.close();
        this.fileNameDialogRef.close();
        // this.popupTempRef.nativeElement.style.visibility = 'hidden';
        this.popupRef.close();
      }
    })
  }
  showSuccessStart() {
    this.dialog.open(SuccessPopupComponent, {
      data: {
        message: 'Tracking started successfully'
      }
    });
  }
   /*
    // jscpd:ignore-end
  */
  showSuccessStop() {
    this.dialog.open(SuccessPopupComponent, {
      data: {
        message: 'Tracking stopped successfully'
      }
    });
  }
  ngAfterViewInit(): void {
  }

  // To-Do - Remove unwanted code
  // processCampaignGraphResponse(data) {
  //   if (data && (Object.keys(data).length > 0)) {
  //     const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  //     let resp = new Array<Object>();
  //     let resp2 = new Array<Object>();
  //     let resp3 = new Array<Object>();
  //     monthName.forEach((val, index) => {
  //       let swObj = data['software'].find(o => o.month === (index + 1));
  //       let configObj = data['config'].find(o => o.month === (index + 1));
  //       let completedCntObj = data['completedCampaignCount'].find(o => o.month === (index + 1));
  //       const obj =
  //       {
  //         name: val,
  //         series: [
  //           {
  //             name: 'Software',
  //             value: swObj ? swObj['count'] : 0,
  //           },
  //           {
  //             name: 'Configuration',
  //             value: configObj ? configObj['count'] : 0,
  //           },
  //           {
  //             name: 'Completed',
  //             value: completedCntObj ? completedCntObj['count'] : 0,
  //           },
  //         ],
  //       }
  //       resp.push(obj);
  //       resp2.push({
  //         name: val,
  //         series: [
  //           {
  //             name: 'FuelCost',
  //             value: 64,
  //           },
  //           {
  //             name: 'Configuration',
  //             value: 30,
  //           },
  //           {
  //             name: 'Completed',
  //             value: 0,
  //           },
  //         ],
  //       })
  //       resp3.push({
  //         name: val,
  //         series: [
  //           {
  //             name: 'ServiceCost',
  //             value: swObj ? swObj['count'] * 2 : 0,
  //           },
  //           {
  //             name: 'Configuration',
  //             value: 0,
  //           },
  //           {
  //             name: 'Completed',
  //             value: 0,
  //           },
  //         ],
  //       })
  //     });
  //   }
  // }
  afterSelectingDeviceType(event) {
    this.selectedFleet = event;
    this.getAllGraphData();
    this.getVehicleMapData().then(() => {
      if (this.map) {
        this.addMarker();
      } else {
        this.loadMap();
      }
    });
  }

  

  /*
    // jscpd:ignore-start
  */
    loadMap() {
      try {
        this.map = new Atlas.Map('geoFenceMap', {
          center: [11.267991, 44.514372],
          zoom: 8,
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
    
        this.map.events.add('load', () => {
          this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
          this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
          this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
          this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
          this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/activeVehicle.svg');
        });
    
        this.map.events.add('ready', () => {
          let vaControls = this.map.controls.getControls();
          this.map.controls.remove(vaControls);
          this.map.controls.add(new Atlas.control.ZoomControl(), {
            position: Atlas.ControlPosition.BottomLeft
          });
          this.map.controls.add(new FullscreenControl({
            style: 'auto'
          }), {
            position: Atlas.ControlPosition.BottomLeft
          });
    
      this.addMarker();
      this.addMarker();
      this.afterSelectingDeviceType;
          this.addMarker();
      this.afterSelectingDeviceType;
        });
      } catch (error) {
        console.error('Error loading map:', error);
        // Handle error (e.g., show error message to user)
      }
    }
  /*
    // jscpd:ignore-end
  */

  startTracking(event, type) {
    if (type === 'start') {
      this.openConfirmPopup();
      this.trackingStarted = true;
    } else if (type === 'stop') {
      this.openStopConfirmPopup();
      this.trackingStarted = false;
    }
  }

  /*
    // jscpd:ignore-start
  */
  addMarker() {
    if (!this.map || !this.rows || this.rows.length === 0) {
      console.warn('Map or vehicle data not ready');
      return;
    }
  
    try {
      const dataSource = new Atlas.source.DataSource(null, {
        cluster: true,
        clusterRadius: 50,
      });
      this.map.sources.add(dataSource);
  
      this.rows.forEach(device => {
        if (device.lattitude !== null && device.longitude !== null) {
          const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([device.longitude, device.lattitude]), {
            id: device.deviceId,
            icon: 'orange-vehicle-icon', // You may want to determine this dynamically
            description: 'Healthy', // You may want to determine this dynamically
            deviceDetails: device
          }));
          dataSource.add([point]);
        }
      });
  
      let clusterColor = '#23036A';
      if (this.theme === 'old') {
        clusterColor = '#3F51B5';
      }
  
      const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
        radius: 20,
        color: clusterColor,
        strokeWidth: 0,
        filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
      })
      const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
        iconOptions: {
          image: ['get', 'icon'],
          // rotation: vehicle.heading,
          anchor: 'center',
          ignorePlacement: true,
          // For smoother animation, allow symbol to overlap all other symbols on the map.
          allowOverlap: true,
          size: 1
        },
        textOptions: {
          // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
          ignorePlacement: true,
  
          // For smoother animation, allow text to overlap all other symbols on the map.
          allowOverlap: true
        },
        fadeDuration: 0,
        filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
      });
  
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
  
      const popup = new Atlas.Popup({
        pixelOffset: [0, 0],
        fillColor: '#172A3F',
        closeButton: true,
      })
      this.popupRef = popup;
      const map2 = this.map;
      const popupTemp = this.popupTempRef.nativeElement;
      // Add a hover event to the symbol layer.
      const _this = this;
      this.map.events.add('mouseover', symbolLayer, function (e: any) {
        // Make sure that the point exists.
        popup.close();
        _this.selectedVehicleLocation = e.shapes[0].data.properties.deviceDetails;
        if (e.shapes && e.shapes.length > 0) {
          let content, coordinate;
          const properties = e.shapes[0].getProperties();
          // content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
          coordinate = e.shapes[0].getCoordinates();
  
          popup.setOptions({
            // Update the content of the popup.
            content: popupTemp,
            // Update the popup's position with the symbol's coordinate.
            position: coordinate
  
          })
          // Open the popup.
          popup.open(map2);
  
  
          _this.showPopup = true;
          popupTemp.style.visibility = 'visible';
  
  
  
        }
      });
  
      if (this.rows.length > 0) {
        this.map.setCamera({
          center: [this.rows[0].longitude, this.rows[0].lattitude],
          zoom: 5,
          duration: 200,
          type: 'fly'
        });
      }
    } catch (error) {
      console.error('Error updating map markers:', error);
      // Handle error (e.g., show error message to user)
    }
  }

  /*
    // jscpd:ignore-start
  */
  // addMarker() {
  //   this.lng = [];
  //   this.lat = [];

  //   /*Create a data source and add it to the map*/
  //   const dataSource = new Atlas.source.DataSource(null, {
  //     cluster: true,
  //     // The radius in pixels to cluster points together.
  //     clusterRadius: 50,
  //   });
  //   this.map.sources.add(dataSource);
  //   this.rows.forEach(device => {
  //     if (device.lattitude !== null && device.longitude !== null) {
  //       const longitude = device.longitude;
  //       const latitude = device.lattitude;

  //       this.lng.push(longitude);
  //       this.lat.push(latitude);

  //       let iconName = 'orange-vehicle-icon';
  //       let status = 'Healthy';

  //       const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
  //         id: device.deviceId,
  //         icon: iconName,
  //         description: status,
  //         deviceDetails: device
  //       }));

  //       // Add the symbol to the dataSource
  //       dataSource.add([point]);
  //     }
  //   });

  //   let clusterColor = '#23036A';
  //   if (this.theme === 'old') {
  //     clusterColor = '#3F51B5';
  //   }

  //   const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
  //     radius: 20,
  //     color: clusterColor,
  //     strokeWidth: 0,
  //     filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
  //   })
  //   const symbolLayer = new Atlas.layer.SymbolLayer(dataSource, 'icon-marker', {
  //     iconOptions: {
  //       image: ['get', 'icon'],
  //       // rotation: vehicle.heading,
  //       anchor: 'center',
  //       ignorePlacement: true,
  //       // For smoother animation, allow symbol to overlap all other symbols on the map.
  //       allowOverlap: true,
  //       size: 1
  //     },
  //     textOptions: {
  //       // For smoother animation, ignore the placement of the text. This skips the label collision calculations.
  //       ignorePlacement: true,

  //       // For smoother animation, allow text to overlap all other symbols on the map.
  //       allowOverlap: true
  //     },
  //     fadeDuration: 0,
  //     filter: ['!', ['has', 'point_count']] // Filter out clustered points from this layer.
  //   });

  //   // Add a layer for rendering point data as symbols.
  //   this.map.layers.add([
  //     clusterBubbleLayer,
  //     // Create a symbol layer to render the count of locations in a cluster.
  //     new Atlas.layer.SymbolLayer(dataSource, 'symbol-layer', {
  //       iconOptions: {
  //         image: 'none' // Hide the icon image.
  //       },
  //       textOptions: {
  //         textField: ['get', 'point_count_abbreviated'],
  //         offset: [0, 0.4],
  //         color: 'white'
  //       }
  //     }),
  //     symbolLayer
  //   ]);

  //   const popup = new Atlas.Popup({
  //     pixelOffset: [0, 0],
  //     fillColor: '#172A3F',
  //     closeButton: true,
  //   })
  //   this.popupRef = popup;
  //   const map2 = this.map;
  //   const popupTemp = this.popupTempRef.nativeElement;
  //   // Add a hover event to the symbol layer.
  //   const _this = this;
  //   this.map.events.add('mouseover', symbolLayer, function (e: any) {
  //     // Make sure that the point exists.
  //     popup.close();
  //     _this.selectedVehicleLocation = e.shapes[0].data.properties.deviceDetails;
  //     if (e.shapes && e.shapes.length > 0) {
  //       let content, coordinate;
  //       const properties = e.shapes[0].getProperties();
  //       // content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
  //       coordinate = e.shapes[0].getCoordinates();

  //       popup.setOptions({
  //         // Update the content of the popup.
  //         content: popupTemp,
  //         // Update the popup's position with the symbol's coordinate.
  //         position: coordinate

  //       })
  //       // Open the popup.
  //       popup.open(map2);


  //       _this.showPopup = true;
  //       popupTemp.style.visibility = 'visible';



  //     }
  //   });

  //   if (this.lng[0] !== undefined && this.lat[0] !== undefined) {
  //     this.map.setCamera({
  //       center: [this.lng[0], this.lat[0]],
  //       zoom: 5,
  //       duration: 200,
  //       type: 'fly'
  //     });
  //   }
  //   this.afterSelectingDeviceType;
  // }
  /*
    // jscpd:ignore-end
  */

  getAllGraphData() {
    this.refreshAllData();
    this.getFuelCostData();
    this.getServiceCostData();
    this.getVehiclePerformanceData();
    this.getPredictiveAnalyticsData();
    this.getDistanceTripData();
    this.getVehicleMapData();
    this.getVehicleStatusData();
    this.getAlertsData();
  }

  getFuelCostData() {
    this.fleetResourceService.getFuelCostByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {
      this.multi2 = res.fuelCostDetail.map(ele => {
        return {
          name: ele.monthOfFuelCost + ' ' + ele.yearOfFuelCost,
          value: ele.fuelCost
        }
      });

    });
  }

  getServiceCostData() {
    this.fleetResourceService.getServiceCostByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {
      this.multi3 = res.serviceCostDetails.map(ele => {
        return {
          name: ele.monthOfServiceCost + ' ' + ele.yearOfServiceCost,
          value: ele.serviceCost
        }
      });
    });
  }

  getVehiclePerformanceData() {
    this.fleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {
      this.commandList = res.vehiclePerformance.map(ele => {
        return {
          'FLEET_MANAGEMENT.DASHBOARD.PARAMS': ele.paramName,
          'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': ele.remainingLife.toFixed(2),
          'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': this.selectedFleet?.vins?.length
        }
      });
    });
  }

  getPredictiveAnalyticsData() {
    this.fleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {
      this.fleetAnalytics = res.analyticsDetail.map(ele => {
        return {
          'FLEET_MANAGEMENT.DASHBOARD.PARAMS': ele.paramName,
          'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': ele.remainingLife.toFixed(2),
          'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': this.selectedFleet?.vins?.length
        }
      });
    });
  }

  getDistanceTripData() {
    let arr = [];
    
    this.fleetResourceService.getTripsAndDistanceUsingGET(this.selectedFleet.fleetId).subscribe((res:any) => {
      this.distanceUserPref = res.userPrefUnitDistance || res.systemDefaultUnitDistance;
      this.currentDistance = this.distanceUserPref === 'miles' ? res.totalDistanceMiles : res.totalDistanceKm;
      this.currentTrips = res.totalTripCount;
      res.monthwiseTripDetails.forEach(ele => {
        let obj = {
          name: ele.month + ' ' + ele.year,
          series: [
            {
              name: 'Trip Count',
              value: ele.tripCount
            },
            {
              name: 'Distance',
              value: this.distanceUserPref === 'miles' ? ele.distanceInMiles : ele.distanceInKm
            }
          ]
        }
        arr.push(obj);
      });
      this.multi = arr;
    });
  }

  getVehicleStatusData() {
    this.fleetResourceService.getAllVehicleHealthByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {

      this.vehicleStatusActive = res.vehicleStatusParam.activeDuty;
      this.vehicleStatusAvailableForDuty = res.vehicleStatusParam.availableForDuty;
      this.vehicleStatusNotAvailable = res.vehicleStatusParam.notAvailableForDuty;
      this.maintenanceUpToDate = res.maintainenceStatusParam.upToDate;
      this.maintenanceScheduled = res.maintainenceStatusParam.scheduled;
      this.maintenanceDue = res.maintainenceStatusParam.maintaineneceDue;
      this.maintenanceOverDue = res.maintainenceStatusParam.overDue;
    })
  }

  getAlertsData(){
    this.fleetResourceService.getSortedActiveFaultsByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe(res => {
      this.faultDataList = res.activeFaultsDTO;
      if(this.faultDataList.length){
        this.isAlertsAvailable = true;
      }
    })
  }

  refreshAllData() {
    this.multi = [];
    this.multi2 = [];
    this.multi3 = [];
    this.fleetAnalytics = [];
    this.commandList = [];
    this.rows = [];
    this.loadMap();
    this.vehicleStatusActive = 0;
    this.vehicleStatusAvailableForDuty = 0;
    this.vehicleStatusNotAvailable = 0;
    this.maintenanceUpToDate = 0;
    this.maintenanceScheduled = 0;
    this.maintenanceDue = 0;
    this.maintenanceOverDue = 0;

    this.currentDistance = 0;
    this.currentTrips = 0;
    this.faultDataList = [];
    this.isAlertsAvailable = false;
  }


  getVehicleMapData(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fleetResourceService.getLocationByFleetIdUsingGET(this.selectedFleet.fleetId).subscribe({
        next: (res) => {
          this.rows = res.locationData.locationDetails;
          this.loadMap();
          resolve();
        },
        error: (err) => {
          console.error('Error fetching vehicle map data:', err);
          reject(err);
        }
      });
    });
  }


  getPercent(type: number, returnType?: string): string | number {
    const vinsLength = this.selectedFleet?.vins?.length || 0;
    let percent = 0;
  
    if (vinsLength > 0 && type != null) {
      percent = (type / vinsLength) * 100;
    }
  
    if (returnType === 'per') {
      // Return percentage formatted as a string with 2 decimal places
      return percent.toFixed(2) + '%';
    } else {
      // Return percentage as a number with 2 decimal places
      return parseFloat(percent.toFixed(2));
    }
  }
}
