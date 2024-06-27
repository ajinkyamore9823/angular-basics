import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, TemplateRef } from '@angular/core';
import * as Atlas from 'azure-maps-control';
import { CampaignDataResourceService, DeviceControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import { Subject } from 'rxjs';
import { style } from '@angular/animations';

declare let FullscreenControl;

@Component({
  selector: 'lib-fleet-dashboard',
  templateUrl: './fleet-dashboard.component.html',
  styleUrls: ['./fleet-dashboard.component.css']
})
export class FleetDashboardComponent implements OnInit {

  selectedDeviceDetails;
  deviceTypeOptions = [];
  showMenu = false;
  map: Atlas.Map;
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
  commandList = [
    {
      subTitle: 'Fuel efficiency',
      title: '98%',
      createdOn: 45
    },
    {
      subTitle: 'Downtime',
      title: '20%',
      createdOn: 39
    },
    {
      subTitle: 'Utilisation rate',
      title: '59%',
      createdOn: 39
    },
    {
      subTitle: 'Safety record',
      title: 'upto 5yrs',
      createdOn: 39
    },
    {
      subTitle: 'Vehicle age',
      title: '34%',
      createdOn: 39
    },
    {
      subTitle: 'Utilisation rate',
      title: '59%',
      createdOn: 39
    },
    {
      subTitle: 'Safety record',
      title: 'upto 5yrs',
      createdOn: 39
    },
    {
      subTitle: 'Vehicle age',
      title: '34%',
      createdOn: 39
    }
  ];

  lng: any = [];
  lat: any = [];
  rows = [];
  theme: any;

  constructor(private campaignDataResourceService: CampaignDataResourceService,
    private deviceController: DeviceControllerService,
    private intercom: IntercomService,
    private dialog: MatDialog) {

  }
  onClickYes: Subject<any> = new Subject();
  /*
    // jscpd:ignore-start
  */
  ngOnInit(): void {
    this.intercom.setSelectedModule('fleet-mgmt');

    this.onClickYes.subscribe(data => {
      console.log('############', data)
    });
    this.deviceController.getDeviceByIdUsingGET(210001)
      .subscribe((resp) => {
        this.intercom.setPersist('selectedDevice', resp)
        this.selectedDeviceDetails = resp;

        setTimeout(() => {
          this.loadMap();
        }, 300);
      })
    // this.openStopConfirmPopup()
    let currentYear: number = new Date().getFullYear();
    this.campaignDataResourceService.getCampaignSummaryGraphUsingGET(currentYear).subscribe(resp => {
      this.processCampaignGraphResponse(resp);
    });
  }
  /*
    // jscpd:ignore-end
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
  ngAfterViewInit(): void {
  }

  /*
    // jscpd:ignore-start
  */
  processCampaignGraphResponse(data) {
    if (data && (Object.keys(data).length > 0)) {
      const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      let resp = new Array<Object>();
      let resp2 = new Array<Object>();
      let resp3 = new Array<Object>();
      monthName.forEach((val, index) => {
        let swObj = data['software'].find(o => o.month === (index + 1));
        let configObj = data['config'].find(o => o.month === (index + 1));
        let completedCntObj = data['completedCampaignCount'].find(o => o.month === (index + 1));
        const obj =
        {
          name: val,
          series: [
            {
              name: 'Software',
              value: swObj ? swObj['count'] : 0,
            },
            {
              name: 'Configuration',
              value: configObj ? configObj['count'] : 0,
            },
            {
              name: 'Completed',
              value: completedCntObj ? completedCntObj['count'] : 0,
            },
          ],
        }
        resp.push(obj);
        resp2.push({
          name: val,
          series: [
            {
              name: 'FuelCost',
              value: swObj ? swObj['count'] : 0,
            },
            {
              name: 'Configuration',
              value: 0,
            },
            {
              name: 'Completed',
              value: 0,
            },
          ],
        })
        resp3.push({
          name: val,
          series: [
            {
              name: 'ServiceCost',
              value: swObj ? swObj['count'] * 2 : 0,
            },
            {
              name: 'Configuration',
              value: 0,
            },
            {
              name: 'Completed',
              value: 0,
            },
          ],
        })
      });
      this.multi = [...resp];
      this.multi2 = [...resp2]
      this.multi3 = [...resp3]
    }
  }
  /*
    // jscpd:ignore-end
  */
  afterSelectingDeviceType(event) {
    console.log(event)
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
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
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
    // jscpd:ignore-end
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


        _this.showPopup = true;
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



}
