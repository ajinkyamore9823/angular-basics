import { Component, OnInit } from '@angular/core';
import { ColumnMode, SortType } from '@swimlane/ngx-datatable';
import { HttpClient } from "@angular/common/http";
import * as JSONEditor from 'jsoneditor';
import * as atlas from 'azure-maps-control';
import { IMapEvent, SearchService, WeatherService } from 'ng-azure-maps';
import { DeviceControllerService, DeviceGroupControllerService } from 'api-lib'


@Component({
  selector: 'lib-device-status',
  templateUrl: './device-status.component.html',
  styleUrls: ['./device-status.component.scss']
})
export class DeviceStatusComponent implements OnInit {

  showDataTable: boolean = false;
  deviceProperties: any = {};
  currentTime: number = new Date().getTime();
  currentTableTitle: String = "";
  deviceList: any = [];
  selectedSessionIndex: number;
  propertiesContainer: any;
  propertiesEditor: any;
  option: any;
  nonUpdatedJson: any;
  selectedDeviceId: any;
  selectedSerialNumber: any
  searchModel: String;
  filteredDeviceList: any = [];
  hardwareComponents: any = [];
  hwColumns: any = [{ prop: 'hardwareId', name: "HARDWARE ID" }, { prop: 'hardwarePosition', name: "HARDWARE POSITION" }, { prop: 'description', name: "DESCRIPTION" }, { prop: 'serial', name: "SERIAL" }, { prop: 'version', name: "VERSION" }];

  ngOnInit(): void {

  }

  rows = [
    {
      "name": "Ethel Price",
      "gender": "female",
      "company": "Johnson, Johnson and Partners, LLC CMP DDC",
      "age": 22
    },
    {
      "name": "Claudine Neal",
      "gender": "female",
      "company": "Sealoud",
      "age": 55
    },
    {
      "name": "Beryl Rice",
      "gender": "female",
      "company": "Velity",
      "age": 67
    },
    {
      "name": "Wilder Gonzales",
      "gender": "male",
      "company": "Geekko"
    },
    {
      "name": "Georgina Schultz",
      "gender": "female",
      "company": "Suretech"
    },
    {
      "name": "Carroll Buchanan",
      "gender": "male",
      "company": "Ecosys"
    },
    {
      "name": "Valarie Atkinson",
      "gender": "female",
      "company": "Hopeli"
    },
    {
      "name": "Schroeder Mathews",
      "gender": "male",
      "company": "Polarium"
    },
    {
      "name": "Lynda Mendoza",
      "gender": "female",
      "company": "Dogspa"
    },
    {
      "name": "Sarah Massey",
      "gender": "female",
      "company": "Bisba"
    },
    {
      "name": "Robles Boyle",
      "gender": "male",
      "company": "Comtract"
    }];

  columns = [{ name: 'Company' }, { name: 'Name' }, { name: 'Gender' }];

  ColumnMode = ColumnMode;
  SortType = SortType;

  constructor(private httpClient: HttpClient, private searchService: SearchService, private deviceGroupControllerService: DeviceGroupControllerService,
    private weatherService: WeatherService, private deviceControllerService: DeviceControllerService) {
    this.deviceControllerService.getDeviceListUsingGET().subscribe(devices => {
      this.deviceList.length = 0;
      this.deviceList = devices
      this.filteredDeviceList = [...this.deviceList];
      if (this.deviceList.length > 0) {
        this.selectedDeviceId = this.deviceList[0].deviceId;
        this.selectedSerialNumber = this.deviceList[0].serialNo;
        this.getInitalDataForTabs(this.selectedDeviceId);
      }
    });

  }

  showHideTable() {
    this.showDataTable = !this.showDataTable;
  }

  getLocalTime(dateString: String) {
    if (!dateString) { return dateString; }
    return dateString.slice(0, dateString.indexOf('+')) + 'Z';
  }

  updateTableData(key: String, el: HTMLElement) {
    this.rows.length = 0;
    this.columns.length = 0;
    this.showDataTable = false;
    if (key === "deviceGroups" || key === "events") {
      let newData = this.deviceProperties['' + key];
      let keys = []
      if (Array.isArray(newData)) {
        keys = this.getKeysForTable(key);
      }
      if (keys != null && keys.length > 0) {
        this.columns.length = 0;
        this.rows.length = 0;
        keys.forEach(k => {
          this.columns.push({ name: k })
        });
        this.rows = [...newData];
        setTimeout(() => {
          this.showDataTable = true;
          el.scrollIntoView();
        }, 200)
      }

    } else {
      this.rows.length = 0;

      this.columns.length = 0;
      this.getKeysForTable(key)
      setTimeout(() => {
        this.showDataTable = true;
        el.scrollIntoView();
      }, 200)
    }

  }

  getKeysForTable(key: String) {
    if (key === "deviceGroups") {
      this.currentTableTitle = "DEVICE GROUP DETAILS";
      return ['deviceGroupId', 'groupName', 'deviceCount'];
    } else if (key === "events") {
      this.currentTableTitle = "EVENT HISTORY"
      return ['eventCode', 'reasonCode', 'hardwareId', 'hardwarePosition', 'dateTime', 'data', 'employeeId'];
    } else if (key === "wbCommands") {
      this.currentTableTitle = "COMMAND HISTORY"
      return []
    } else if (key === "configTables") {
      this.currentTableTitle = "CONFIG TABLES"
      return []
    } else {
      this.currentTableTitle = "SOFTWARE UPDATES"
      return []
    }
  }


  selectDevice(device: any, index: number) {
    this.selectedSessionIndex = index;
    this.selectedDeviceId = device.deviceId;
    this.selectedSerialNumber = device.serialNo;
    this.hardwareComponents.length = 0;
    this.deviceProperties = {};
    this.nonUpdatedJson = {};
    this.rows.length = 0;
    this.columns.length = 0;
    this.showDataTable = false;
    this.getInitalDataForTabs(this.selectedDeviceId);
  }

  initJSONEditor() {
    this.propertiesContainer = document.getElementById('reported-properties');
    //const desiredContainer = document.getElementById('desired-properties');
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
    //const desiredEditor = new JSONEditor(desiredContainer, options);
    // set json
    //desiredEditor.set(initialJson)
    // get json
    //const latestdesired = desiredEditor.get();
  }

  changeBreadcrumb(event: any) {
    setTimeout((e) => {
      console.log('init json editor on breadcrumb')
      this.initJSONEditor()
    }, 3000)
  }

  generateDataforJsonEditor(data: any) {
    if (Array.isArray(data) && data.length > 0) {
      let resultingJson = {};
      data.forEach(element => {
        resultingJson[element.propertyName] = {}
        resultingJson[element.propertyName]['reported'] = element.value;
        resultingJson[element.propertyName]['desired'] = element.value;
      });

      return resultingJson;

    }
    return {};
  }

  updateDesiredProperties() {
    let updatedPropsJson = this.propertiesEditor.get();
    if (updatedPropsJson != null) {
      let keys = Object.keys(updatedPropsJson);
      keys.forEach(key => {
        if (updatedPropsJson[key]['desired'] != null) {
          this.httpClient.post<any>("https://dms-dev-api.azurefd.net/services/device-management/api/v1/device/" + this.selectedDeviceId + "/desired/" + key, { propertyName: key, value: updatedPropsJson[key]['desired'] }).subscribe(data => {
            alert("Updatd Device Twin Desired Properties.")
          });
        }
      })
    }
  }

  getInitalDataForTabs(deviceId: any) {
    this.deviceControllerService.getDevicePropertiesUsingGET(deviceId).subscribe(
      (data) => {
        this.deviceProperties = {};
        this.deviceProperties = data;
        this.deviceProperties.operationalStateUpdatedAt = this.getLocalTime(this.deviceProperties.operationalStateUpdatedAt);
        this.deviceProperties.faultStatusUpdatedAt = this.getLocalTime(this.deviceProperties.faultStatusUpdatedAt);
        this.deviceProperties.connectionStateUpdatedAt = this.getLocalTime(this.deviceProperties.connectionStateUpdatedAt);
      }
      //tab 1
    );
    this.deviceGroupControllerService.getDeviceGroupsByDeviceUsingGET(deviceId).subscribe((data: any) => {
      this.deviceProperties['deviceGroups'] = data.deviceGroups;
      console.group('DGs: ', this.deviceProperties['deviceGroups']);
      // tab 1 - table
    });
    this.httpClient.post<any>('https://prod-31.centralindia.logic.azure.com:443/workflows/dc184352179843aea21cc4c233183d29/triggers/manual/paths/invoke?api-version=2016-10-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=RbR-EGdhDXs2Gjxer_3eR9lDdrz97AOGIGd-uOsKR3U', { deviceId: this.selectedSerialNumber }).subscribe((eventData) => {
      this.deviceProperties['events'] = eventData.value;
      console.group('eventData: ', this.deviceProperties['events']);
      // this.initJSONEditor();
    });
    this.deviceControllerService.getAllDeviceTwinReportedPropertiesUsingGET(deviceId).subscribe(reportedData => {
      this.nonUpdatedJson = this.generateDataforJsonEditor(reportedData);
      console.log("this.nonUpdatedJson", this.nonUpdatedJson)
      this.initJSONEditor();
    }, e => {
      this.nonUpdatedJson = { error: 'Missing properties' }
      console.warn('Not able to get reported properties')
    })
    this.deviceControllerService.getAllHardwareComponentsByDeviceIdUsingGET(deviceId).subscribe(hwComp => {
      this.hardwareComponents = [...hwComp["content"]];
      //tab 3, hardware components
    })
  }

  updateList(event: any) {
    // if(event!= null){
    //   this.filteredDeviceList.length = 0;
    //   if(event === null || event === ""){
    //     this.filteredDeviceList = [...this.deviceList];
    //   }else{
    //    // console.log(this.deviceList.filter(device => device.title.toLowerCase().includes(event.toLowerCase())))

    //    let dev = this.deviceList.filter(device => {
    //       if(device.title != null){
    //         return device.title.toLowerCase().includes(event.toLowerCase())
    //       }else{
    //         return false;
    //       }          
    //     });
    //     this.filteredDeviceList = [...dev];
    //   }
    // }

    const text = event.toLowerCase();
    if (text) {
      this.filteredDeviceList = this.deviceList.filter(user => {
        let isMatched = false;
        ['deviceId', 'serialNo'].forEach(fdk => {
          if ((user[fdk] + '' || '').toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredDeviceList = null;
    }

  }

  mapClick(event: atlas.MapMouseEvent) {
    console.log(event.position)

    this.weatherService.getCurrentConditions(event.position[0], event.position[1]).subscribe(result => {
      console.log(JSON.stringify(result.results[0]));
    });
  }

  mapReady(event: IMapEvent) {

    this.searchService
      .searchAddress("berlin", { countrySet: ['de', 'us'] })
      .subscribe(response => {
        const features = [];
        for (const result of response.results) {
          event.map.markers.add(new atlas.HtmlMarker({
            position: [result.position.lon, result.position.lat]
          }));
          features.push(new atlas.data.Point([result.position.lon, result.position.lat]));
        }

        event.map.setCamera({
          bounds: atlas.data.BoundingBox.fromData(features)
        });
      });;
  }
}
