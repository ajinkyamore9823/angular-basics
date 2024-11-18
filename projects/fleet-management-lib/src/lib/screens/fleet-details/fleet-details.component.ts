import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { IntercomService, UserAuthority } from 'common-lib';
import * as Atlas from 'azure-maps-control';
import { DeviceControllerService } from 'api-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
declare let FullscreenControl;

@Component({
  selector: 'lib-fleet-details',
  templateUrl: './fleet-details.component.html',
  styleUrls: ['./fleet-details.component.scss']
})
export class FleetDetailsComponent implements OnInit {
  selectedFleet = {
    fleetName: 'Fleet Cargo 001',
    deviceCount: 30
  };
  activeSlide: string;
  listOptions = {
    sortKeys: ['fleetName', 'deviceCount'],
    sortLabels: ['Fleet Name', 'Device Count'],
    list: [{
      fleetName: 'Fleet Cargo 001',
      deviceCount: 30
    },
    {
      fleetName: 'Fleet Cargo 002',
      deviceCount: 40
    },
    {
      fleetName: 'Fleet Cargo 003',
      deviceCount: 20
    },
    {
      fleetName: 'Fleet Cargo 004',
      deviceCount: 25
    },
    {
      fleetName: 'Fleet Cargo 005',
      deviceCount: 42
    },
    {
      fleetName: 'Fleet Cargo 006',
      deviceCount: 34
    },
    {
      fleetName: 'Fleet Cargo 007',
      deviceCount: 22
    },
    {
      fleetName: 'Fleet Cargo 008',
      deviceCount: 30
    },
  ],
    onSelectItem: this.onSelectItem.bind(this),
    paginationEnabled: false
  };
  editBtnColor = 'bg-dark';
  selectedDevice: any;
  mainContentOptions = {
    createBtn: 'New Fleet',
    cancleBtn: 'Edit Fleet',
    tabs: ['Fleet Details', 'No of Vehicles', 'Reports'],
    permissions:[UserAuthority.USER.CREATE_USER,UserAuthority.USER.UPDATE_USER],
  };
  breadHeight = 0;
  map: Atlas.Map;

  multi: any[];
  views: any[] = [450, 210];
  selectedDeviceDetails;
  lng: any = [];
  lat: any = [];
  rows = [];
  theme: any;
  // @ViewChild('popupTemp', { 'read': ElementRef, static: false }) template: ElementRef<HTMLTemplateElement>;
  fileNameDialogRef: MatDialogRef<ConfirmationPopupComponent>;
  stopPopup: MatDialogRef<ConfirmationPopupComponent>;
  @ViewChild('popupTemp') popupTempRef: ElementRef;
  popupRef: any;
  trackingStarted = false;

  constructor(private intercom: IntercomService,
    private deviceController: DeviceControllerService,
    private dialog: MatDialog) { }

  /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    this.activeSlide = 'Fleet Details';
    this.intercom.setSelectedModule('fleet-mgmt');
    this.breadHeight = this.intercom.getPersist('breadHeight');

    this.deviceController.getDeviceByIdUsingGET(210001)
      .subscribe((resp) => {
        this.intercom.setPersist('selectedDevice', resp)
        this.selectedDeviceDetails = resp;

        setTimeout(() => {
          this.loadMap();
        }, 300);
      });
  }
  /*
    // jscpd:ignore-end
  */

  onSelectItem(event) {
    this.selectedFleet = event;
  }

  afterTabSelected(tab){
    this.activeSlide = tab;
  }

  
  /*
    // jscpd:ignore-start
  */
  loadMap() {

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
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
      }
    });
    this.map.events.add('load', () => {
      this.map.imageSprite.add('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
      this.map.imageSprite.add('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
      this.map.imageSprite.add('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
      this.map.imageSprite.add('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');

      setTimeout(() => {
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
        }, 50)
      }, 50);
      this.rows = [{
        ...this.selectedDeviceDetails
      }];
      this.addMarker();
    });
  }
  /*
      // jscpd:ignore-end
  */


   /*
    // jscpd:ignore-start
  */ 
  addMarker() {
    this.lng = [];
    this.lat = [];
    
    /*Create a data source and add it to the map*/
    const dataSource = new Atlas.source.DataSource(null, {
      cluster: true,
      // The radius in pixels to cluster points together.
      clusterRadius: 50,
    });
    this.map.sources.add(dataSource);
    this.rows.forEach(device => {
      if (device.latitude !== null && device.longitude !== null) {
        const longitude = device.longitude;
        const latitude = device.latitude;

        this.lng.push(longitude);
        this.lat.push(latitude);

        let iconName = '';
        let status = '';
        // if(f>no>nc>healty)
        if (device.faultStatus != 'None') {
          iconName = 'orange-vehicle-icon';
          status = 'Faulty';
        } else if (device.operationalStatus != 'In Operation') {
          iconName = 'red-vehicle-icon';
          status = 'Not In Operation';
        } else if (device.connectionState != 'Connected') {
          iconName = 'grey-vehicle-icon';
          status = 'Disconnected';
        } else {
          iconName = 'green-vehicle-icon';
          status = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName,
          description: status
        }));

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }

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
      pixelOffset: [0, -18],
      fillColor: '#172A3F',
      closeButton: false
    })
    this.popupRef = popup;
    const map2 = this.map;
    const popupTemp = this.popupTempRef.nativeElement;
    // Add a hover event to the symbol layer.
    const _this = this;
    this.map.events.add('click', symbolLayer, function (e: any) {
      // Make sure that the point exists.
      console.log(_this)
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


        // _this.showPopup = true;
        popupTemp.style.visibility = 'visible';



      }
    });


    if (this.lng[0] !== undefined && this.lat[0] !== undefined) {
      this.map.setCamera({
        center: [this.lng[0], this.lat[0]],
        zoom: 10,
        duration: 200,
        type: 'fly'
      });
    }
  }
  /*
      // jscpd:ignore-end
  */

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
      console.log(222222, res);
      if (res.popupType === 'start') {
        this.showSuccessStart();
      } else if (res.popupType === 'stop') {
        this.showSuccessStop();
        this.fileNameDialogRef.close();
        this.popupTempRef.nativeElement.style.visibility = 'hidden';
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
        this.popupTempRef.nativeElement.style.visibility = 'hidden';
        this.popupRef.close();
      }
    })
  }
  /*
      // jscpd:ignore-end
  */
  showSuccessStart() {
    this.dialog.open(SuccessPopupComponent, {
      data: {
        message: 'Tracking started successfully'
      }
    });
  }
  showSuccessStop() {
    this.dialog.open(SuccessPopupComponent, {
      data: {
        message: 'Tracking stopped successfully'
      }
    });
  }

  startTracking(event, type) {
    if (type === 'start') {
      this.openConfirmPopup();
      this.trackingStarted = true;
    } else if (type === 'stop') {
      this.openStopConfirmPopup();
      this.trackingStarted = false;
    }
  }

}
