import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CommandExecutionResourceService, CommandResourceService, DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, ManifestContentDTO, ManifestVersionResourceService, PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { IntercomService, Page, PaginationComponent } from 'common-lib';
import { SearchService, WeatherService } from 'ng-azure-maps';
import * as JSONEditor from 'jsoneditor';
import { ActivatedRoute, Router } from '@angular/router';
import { SelectCommandPopupComponent } from '../../../components/select-command-popup/select-command-popup.component';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';
import { UpdateResourceService } from 'api-lib';
import { COMPONENT_STATE } from 'common-lib';
import { MatTableDataSource } from '@angular/material/table';

declare let FullscreenControl;

@Component({
  selector: 'lib-view-device-monitor-screen',
  templateUrl: './view-device-monitor-screen.component.html',
  styleUrls: ['./view-device-monitor-screen.component.scss']
})
export class ViewDeviceMonitorScreenComponent implements OnInit {

  constructor(
    private dialog: MatDialog,
    private intercom: IntercomService,
    private manifestResourceService: ManifestVersionResourceService,
    private deviceController: DeviceControllerService,
    private updatemgmtService: UpdateResourceService
  ) {

  }

  map: Atlas.Map;
  mapKey: string;
  mapCenter: any;
  theme: any;
  isLoading = false;

  rows = [];
  lng: any = [];
  lat: any = [];

  listOptions = {
    sortKeys: ['title', 'serialNo'],
    sortLabels: ['Device Name', 'Serial Number'],
    list: [{}],
    onSelectItem: this.selectSidebarItem.bind(this)
  };

  mainContentOptions = {
    createBtn: false,
    cancleBtn: false,
    refreshBtn: true,
    tabs: ['Status', 'Device Properties', 'Device Configuration', 'Configuration Tables'],
    onCreateClicked: this.onCreateClicked.bind(this),
    onEditClicked: this.onEditClicked.bind(this),
    afterTabSelected: this.afterTabSelected.bind(this),
    onRefreshBtn: this.refreshContent.bind(this)
  };

  activeSlide: string;
  tabs: string[] = ['Status', 'Device Properties', 'Device Configuration', 'Configuration Tables'];

  deviceConfigurationTabs = ['Software Manifest', 'Hardware Components'];
  activeDeviceConfSlide: string;

  statusTabs = ['Command History', 'Event History', 'Software Update History', 'Configuration Table Update History'];
  activeStatusSlide = '';

  commandSelected = false;
  searchModel: string;
  filteredContents: any = false;

  selectedDevice;
  selectedDeviceDetails;
  propertiesContainer: any;
  propertiesEditor: any;
  commandList: any = [];
  nonUpdatedJson: any;
  deviceMonitoringListData;

  Breadcrumb;

  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 5;
  PAGES = 1;

  wbCommands;

  dataSource = [];

  displayedColumns = ['CAMPAIGN NAME AND ID', 'UPDATE STATUS', 'TIMESTAMP', '#'];
  updateItems = [{
      stepName: 'Download accepted',
      status: 'COMMPLETED'
    },
    {
      stepName: 'Package Updated',
      status: 'COMMPLETED'
    },
    {
      stepName: 'Manifest updated',
      status: 'COMMPLETED'
    }
  ];

  public expandedElement: any;

  dtabs = ['Update', 'Configuration tables'];
  activeTab = 'Update';

  dataSoftwareSource = [];
  softwareManifestDataSource = new MatTableDataSource<any>();
  hardwareManifestDataSource = [];

  softwareColumns = ['CAMPAIGN NAME AND ID', 'UPDATE STATUS', 'TIMESTAMP', '#'];
  updateSoftwareItems = [{
      stepName: 'Download accepted',
      status: 'COMMPLETED'
    },
    {
      stepName: 'Package Updated',
      status: 'COMMPLETED'
    },
    {
      stepName: 'Manifest updated',
      status: 'COMMPLETED'
    }
  ];

  softwareTabs = ['Update', 'Software Details'];
  activeSoftwareTab = 'Update';
  dataSoftwareContent = [];


  onEditClicked() {

  }

  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

  onCreateClicked() {

  }

  refreshContent() {
    this.selectSidebarItem(this.selectedDevice);
    this.activeSlide = this.tabs[0];
    this.Breadcrumb = this.tabs[0];
  }

  ngOnInit(): void {
    this.selectedDevice = this.intercom.getPersist('selectedDevice');
    this.activeSlide = this.tabs[0];
    this.Breadcrumb = this.tabs[0];
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.setComponentState('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);

    this.deviceController.getDeviceListUsingGET(0, 100).subscribe((resp: any) => {
      this.deviceMonitoringListData = PaginationComponent.processPages(resp, this.PAGES, this.PER_PAGE);
      this.listOptions = {
        ...this.listOptions,
        list: resp
      };
      if (!this.selectedDevice || Object.keys(this.selectedDevice).length == 0) {
        this.selectSidebarItem(this.deviceMonitoringListData[0]);
        this.intercom.setPersist('selectedDevice', this.deviceMonitoringListData[0]);
        this.selectedDevice = this.deviceMonitoringListData[0];
        this.fetchInfo(this.selectedDevice);
      }
    });

    if (this.selectedDevice.deviceId){
      this.fetchInfo(this.selectedDevice);
    }

  }

  // method overridding
  selectSidebarItem(device) {
    if (device.deviceId) {
      this.deviceController.getDeviceByIdUsingGET(device.deviceId)
        .subscribe((resp) => {
          this.intercom.setPersist('selectedDevice', resp)
          this.selectedDevice = resp;
          this.fetchInfo(this.selectedDevice);
          // this.intercom.publish('selectedDevice', resp);
          setTimeout(() => {
            this.loadMap();
          }, 500);
        });
    } else {
      this.selectedDevice = device;
      this.intercom.setPersist('selectedDevice', device);
      this.fetchInfo(this.selectedDevice);
      // this.intercom.publish('selectedDevice', device);
    }
  }

  fetchInfo(device) {
    console.log("Device: ", device);
    this.deviceController.getDeviceByIdUsingGET(device.deviceId).subscribe(resp => {
      this.selectedDeviceDetails = resp;
      this.commandList = [{
          subTitle: 'Opreational State',
          title: 'NOT IN OPREATION',
          createdOn: this.selectedDeviceDetails.operationalStatusAt
        },
        {
          subTitle: 'Connection State:',
          title: 'CONNECTED',
          createdOn: this.selectedDeviceDetails.connectionStateAt
        },
        {
          subTitle: 'Fault Status:',
          title: 'FAULTY',
          createdOn: this.selectedDeviceDetails.faultStatusAt
        },
        {
          subTitle: 'Latest Event:',
          title: 'Event Code Hardware ID',
          createdOn: new Date().toDateString()
        },
        {
          subTitle: 'Device Groups:',
          title: '4 GROUPS',
          createdOn: new Date().toDateString()
        },
        {
          subTitle: 'Latest Command:',
          title: 'COMMAND CODE',
          createdOn: new Date().toDateString()
        },
        {
          subTitle: 'Software Update Status:',
          title: 'SUCCESS',
          createdOn: new Date().toDateString()
        }
      ];
    });

    this.deviceController.getAllDeviceTwinReportedPropertiesUsingGET(this.selectedDevice.deviceId).subscribe(reportedData => {
      this.nonUpdatedJson = reportedData[0].value;

    }, e => {
      this.nonUpdatedJson = {
        error: 'Missing properties'
      };
      console.warn('Not able to get reported properties');
    });
  }

  onJSONSaved(newJson) {
    this.updateDesiredProperties(newJson);
  }

  createBreadcrumb(Breadcrumb, activeStatusSlide) {
    if (activeStatusSlide) {
      return `Device Monitoring > ${Breadcrumb} > ${activeStatusSlide}`;
    }
    return `Device Monitoring > ${Breadcrumb}`;
  }

  afterTabSelected(tab: string) {
    this.activeSlide = tab;
    this.Breadcrumb = tab;
    if ('Device Properties' === this.activeSlide) {
      setTimeout(() => {
        this.initJSONEditor();
      }, 1000);
    }
  }

  selectedTab(tab: string) {
    this.activeStatusSlide = tab;
    if (tab === this.statusTabs[0]) {
      // this.updatemgmtService.getAllCampaignUsingGET(this.selectedDevice.deviceId).subscribe(
      //   (data) => {
      //     console.log('DATA: ', data);
      //     this.dataSoftwareContent = data.content;
      //     this.dataSoftwareSource.data = data.content;
      //     this.PER_PAGE = data.size;
      //     this.PAGES = data.totalPages;
      //   },
      //   (err) => {
      //     console.log('ERRL ', err);
      //   }
      // );
    }
    if (tab === this.statusTabs[1]) {
      // this.updatemgmtService.getAllCampaignUsingGET(this.selectedDevice.deviceId).subscribe(
      //   (data) => {
      //     console.log('DATA: ', data);
      //     this.dataSoftwareContent = data.content;
      //     this.dataSoftwareSource.data = data.content;
      //     this.PER_PAGE = data.size;
      //     this.PAGES = data.totalPages;
      //   },
      //   (err) => {
      //     console.log('ERRL ', err);
      //   }
      // );
    }
    if (tab === this.statusTabs[2]) {
      this.updatemgmtService.getAllCampaignUsingGET(this.selectedDevice.deviceId).subscribe(
        (data) => {
          console.log('DATA: ', data);
          const da = data.content.map(d => {
            return {
              'CAMPAIGN NAME AND ID': `${d.campaignTitle} ${d.campaignId}`,
              'UPDATE STATUS': `${d.status}`,
              TIMESTAMP: d.expiryOn,
              Update: d.statusHistory.map((z: any) => {
                return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
              }),
              'Software Details': this.manifestResourceService.getAllContentVersionByManifestVersionIdUsingGET(1).subscribe(resp => {
                let z: ManifestContentDTO | any;
                z = resp.content;
                console.log('s/w manifest details resp', z);
                z.map((d: any) => {
                  console.log('filename is ', d.fileName);
                  return { stepName: d.fileName, status: 'COMPLETED', statusOn: d.fileName };
                });
              })
            };
          });
          console.log("DXS: ", da);
          this.dataSoftwareContent = da;
          this.dataSoftwareSource = da;
          this.PER_PAGE = data.size;
          this.PAGES = data.totalPages;
        },
        (err) => {
          this.dataSoftwareContent = [];
          this.dataSoftwareSource = [];
          console.log('ERRL ', err);
        }
      );
    }
    if (tab === this.statusTabs[3]) {
      this.dataSoftwareContent = [];
      this.dataSource = [];

      // this.updatemgmtService.getAllCampaignUsingGET(5001).subscribe(
      //   (data) => {
      //     console.log('DATA: ', data);
      //     const da = data.content.map(d => {
      //       return {
      //         'CAMPAIGN NAME AND ID': `${d.campaignTitle} ${d.campaignId}`,
      //         'UPDATE STATUS': `${d.status}`,
      //         TIMESTAMP: d.expiryOn,
      //         Update: d.statusHistory.map((z: any) => {
      //           return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
      //         }),
      //         'Configuration tables': d.statusHistory.map(z => {
      //           return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
      //         })
      //       };
      //     });
      //     console.log("DXS: ", da);
      //     this.dataSoftwareContent = da;
      //     this.dataSource = da;
      //     this.PER_PAGE = data.size;
      //     this.PAGES = data.totalPages;
      //   },
      //   (err) => {
      //     this.dataSoftwareContent = [];
      //     this.dataSource = [];
      //     console.log('ERRL ', err);
      //   }
      // );
      // this.manifestResourceService.getContentVersionBySearchCriteriaUsingGET1("Bus_Validator", "SOFTWARE").subscribe(d => {
      //   console.log("CDATA: ", d);
      // })
      // Software Manifest Inner Content
      // this.manifestResourceService.getManifestDetailsByIdUsingGET(2).subscribe(
      //   (data) => {
      //     console.log('MDATA: ', data);
          // const da = data.content.map(d => {
          //   return {
          //     'CAMPAIGN NAME AND ID': `${d.campaignTitle} ${d.campaignId}`,
          //     'UPDATE STATUS': `${d.status}`,
          //     TIMESTAMP: d.expiryOn,
          //     Update: d.statusHistory.map((z: any) => {
          //       return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
          //     }),
          //     'Configuration tables': d.statusHistory.map(z => {
          //       return { stepName: z['update_status'], status: 'COMPLETED', statusOn: z['status_on'] };
          //     })
          //   };
          // });
          // console.log("DXS: ", da);
          // this.dataSoftwareContent = da;
          // this.dataSoftwareSource = da;
          // this.PER_PAGE = data.size;
          // this.PAGES = data.totalPages;
      //   },
      //   (err) => {
      //     this.dataSoftwareContent = [];
      //     this.dataSoftwareSource = [];
      //     console.log('ERRL ', err);
      //   }
      // );
    }
  }

  generateDataforJsonEditor(data: any) {
    if (Array.isArray(data) && data.length > 0) {
      const resultingJson = {};
      data.forEach(element => {
        resultingJson[element.propertyName] = {};
        resultingJson[element.propertyName].reported = element.value;
        resultingJson[element.propertyName].desired = element.value;
      });
      return resultingJson;
    }
    return {};
  }

  updateDesiredProperties(updatedPropsJson = null) {
    if (updatedPropsJson != null) {

      updatedPropsJson.forEach(o => {

        this.deviceController.updateDeviceTwinPropertiesUsingPOST(o.value, this.selectedDevice.deviceId, o.propertyName).subscribe((x) => {
          alert('Updatd Device Twin Desired Properties.');
        });

      });
    }
  }

  onPrevClick() {
    this.commandSelected = false;
  }

  updateDeviceList({ search, value }) {
    this.searchModel = search;
    if (this.searchModel === '') {
      this.filteredContents = this.commandList;
    } else {
      this.filteredContents = value;
    }
    // text = text.toLowerCase();
    // if (text) {
    //   this.filteredContents = this.commandList.filter(user => {
    //     let isMatched = false;
    //     Object.keys(this.commandList[0]).forEach(fdk => {
    //       if ((user[fdk] || '').toString().toLowerCase().includes(text)) {
    //         isMatched = true;
    //       }
    //     });
    //     return isMatched;
    //   });
    // } else {
    //   this.filteredContents = null;
    // }
  }

  initJSONEditor() {
    this.propertiesContainer = document.getElementById('reported-properties');
    // const desiredContainer = document.getElementById('desired-properties');
    if (!this.propertiesContainer) {
      return;
    }
    const initialJson = {
      Array: [1, 2, 3],
      Boolean: true,
      Null: null,
      Number: 123,
      Object: {
        a: 'b',
        c: 'd'
      },
      String: 'Hello World'
    };
    const options = {};
    if (this.propertiesEditor == null) {
      this.propertiesEditor = new JSONEditor(this.propertiesContainer, options);
      this.propertiesEditor.set(this.nonUpdatedJson || initialJson);
    } else {
      this.propertiesEditor.set(this.nonUpdatedJson || initialJson);
    }
    // const desiredEditor = new JSONEditor(desiredContainer, options);
    // set json
    // desiredEditor.set(initialJson)
    // get json
    // const latestdesired = desiredEditor.get();
  }

  viewHistory(element: any) {
    this.commandSelected = element;
    // const dialogRef = this.dialog.open(PopupComponent, {
    //   data: {
    //     title: 'Send command to selected device',
    //     showLExecuteCommand: true,
    //     type: 'EXECUTE_COMMAND',
    //     executeCommandData: element
    //   }
    // });
  }

  sendCommand() {
    const dialogRef = this.dialog.open(SelectCommandPopupComponent);
    dialogRef.afterClosed().subscribe(d => {
      console.log('S: ', d);
      if (d !== null) {
        // const params = {
        //   deviceTypeId: 'number',
        //   filterCriteria: Array<'FilterCriteria'>,
        //   param: Array<'ParamValues'>,
        //   version: 'string',
        // };
        // this.commandExecutionService.executeCommandUsingPOST({}).subscribe(s => {
        //     console.log('AS: ', s);
        //   });
      }
    });
  }

  softwareRowClicked(row) {
    const rowData = row.element.data[row.index];
    console.log(rowData);
    this.manifestResourceService.getAllContentVersionByManifestVersionIdUsingGET(rowData.manifestVersionId).subscribe(data => {
      const dataContent = data.content.map(d => { return { "COMPONENT FILE NAME": d.fileName, "VERSION NUMBER": d.version,} })
      this.softwareManifestDataSource.data[row.index] = { ...this.softwareManifestDataSource.data[row.index], children: dataContent };
      // this.softwareManifestDataSource.data = { ...this.softwareManifestDataSource.data }; // did intentonally to update the view
      console.log("Changed: ", this.softwareManifestDataSource.data);
    })
  }

  selectDeviceConfigurationTab(text: string) {
    this.activeDeviceConfSlide = text;
    if (text === this.deviceConfigurationTabs[0]){
      this.manifestResourceService.getContentVersionBySearchCriteriaUsingGET1('Bus_Validator', 'SOFTWARE')
        .subscribe((data: any) => {
          console.log("DA: ", data);
          this.softwareManifestDataSource.data = data;
          const l = [];
          data.forEach(d => {
            const x = {
              'SOFTWARE MANIFEST FILENAME': d.fileName,
              'VERSION NUMBER': d.version,
              'DEVICE TYPE': d.version,
              'REVISION NUMBER': d.version,
              children: [
                { "COMPONENT FILE NAME": "", "VERSION NUMBER": "",}
              ],
              data,
            };
            l.push(x);
          });
          this.softwareManifestDataSource.data = l;
          console.log('Processed data ', this.softwareManifestDataSource.data);
        });
    }
    if (text === this.deviceConfigurationTabs[1]){
      this.deviceController.getAllHardwareComponentsByDeviceIdUsingGET(this.selectedDevice.deviceId)
        .subscribe((data: any) => {
          this.hardwareManifestDataSource = data.content.map(d => {
            return {
              'HARDWARE MANIFEST FILENAME': d.description,
              'Hardware Id': d.hardwareId,
              Version: d.version,
              Serial: d.serial,
              'Hardware Position': d.hardwarePosition,
            }
          })
          console.log(this.hardwareManifestDataSource);
          // this.softwareManifestDataSource.data = data.content;
      });
      // this.deviceTypeController
      // .getHardwareComponentsForDeviceTypeUsingGET(this.selectedDevice.deviceId)
      // .subscribe(data => {
      //   console.log("DD: ", data);
      //   const l = [];
      //   data.forEach(d => {
      //     const x = {
      //       'HARDWARE MANIFEST FILENAME': "Loremipsum dolar",
      //       'Hardware Id': d.hardwareId,
      //       Version: d.version,
      //       Serial: d.serial,
      //       'Hardware Position': d.hardwarePosition,
      //     };
      //     l.push(x);
        // this.hardwareManifestDataSource = l;
    }
  }

  onResized(event) {
    this.map.resize();
  }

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
      // Construct a zoom control and add it to the map.
      this.map.controls.add(new Atlas.control.ZoomControl(), {
        position: Atlas.ControlPosition.BottomLeft
      });

      this.map.controls.add(new FullscreenControl({
        style: 'auto'
      }), {
        position: Atlas.ControlPosition.BottomLeft
      });
      this.rows = [{
        ...this.selectedDeviceDetails
      }];
      this.removeMapLayers();
      this.addMarker();
    });
  }

  addMarker() {
    this.lng = [];
    this.lat = [];
    const popupTemplate = '<div class="customInfobox" style="padding: 10px"><div class="name">Device ID: {id}</div> Status: {description}</div>';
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
        if (device.faultStatus != 'No Fault') {
          iconName = 'orange-vehicle-icon';
          status = 'Faulty';
        } else if (device.operationalStatus != 'In Operation') {
          iconName = 'red-vehicle-icon';
          status = 'Not In Operation';
        } else if (device.connectionState == 'Disconnected') {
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
    });

    const map2 = this.map;

    // Add a hover event to the symbol layer.
    this.map.events.add('mouseover', symbolLayer, function (e: any) {
      // Make sure that the point exists.
      if (e.shapes && e.shapes.length > 0) {
        let content, coordinate;
        const properties = e.shapes[0].getProperties();
        content = popupTemplate.replace(/{id}/g, properties.id).replace(/{description}/g, properties.description);
        coordinate = e.shapes[0].getCoordinates();

        popup.setOptions({
          // Update the content of the popup.
          content,

          // Update the popup's position with the symbol's coordinate.
          position: coordinate

        });
        // Open the popup.
        popup.open(map2);
      }
    });

    this.map.events.add('mouseleave', symbolLayer, function () {
      popup.close();
    });
    this.map.setCamera({
      center: [this.lng[0], this.lat[0]],
      zoom: 15,
      duration: 200,
      type: 'fly'
    });
  }

  removeMapLayers() {
    if (this.map.layers.getLayerById('icon-marker')) {
      this.map.layers.remove('icon-marker');
    }
    if (this.map.layers.getLayerById('symbol-layer')) {
      this.map.layers.remove('symbol-layer');
    }
  }


}
