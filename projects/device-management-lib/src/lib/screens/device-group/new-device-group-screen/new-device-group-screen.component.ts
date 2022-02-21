import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
//import { IntercomService } from '../../../services/intercom.service';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import * as atlas from 'azure-maps-control';
import { IMapEvent, SearchService, WeatherService } from 'ng-azure-maps';

const ELEMENT_DATA: any[] = [
  { completed: false, position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { completed: false, position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { completed: false, position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
];


@Component({
  selector: 'lib-new-device-group-screen',
  templateUrl: './new-device-group-screen.component.html',
  styleUrls: ['./new-device-group-screen.component.scss']
})
export class NewDeviceGroupScreenComponent implements OnInit {
  newDeviceForm: FormGroup;

  searchModel: string;
  filteredContents = null;

  deviceTypeOptions: string[] = ['TVM', 'Gateway validator', 'Bus Validator', 'Station Validator'];
  deviceType = false;

  mapEnabled = false;

  displayedColumns: string[] = [ 'select', 'position', 'name', 'weight', 'symbol' ];
  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
  selection = new SelectionModel <any> (true, []);

  allComplete = false;

  updateAllComplete() {
    this.allComplete = this.dataSource.data != null && this.dataSource.data.every(t => t.completed);
  }

  someComplete(): boolean {
    if (this.dataSource.data == null) {
      return false;
    }
    return this.dataSource.data.filter(t => t.completed).length > 0 && !this.allComplete;
  }

  setAll(completed: boolean) {
    this.allComplete = completed;
    if (this.dataSource.data == null) {
      return;
    }
    this.dataSource.data.forEach(t => (t.completed = completed));
  }

  constructor(
    private intercom: IntercomService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private deviceTypeController: DeviceTypeControllerService,
    private searchService: SearchService,
    private weatherService: WeatherService
  ) {}

  saveDevice() {
    if (this.getformControls()) {
      const newDeviceType = {
        deviceType: this.getformControls().deviceType.value,
        deviceTypeName: this.getformControls().deviceTypeName.value
      };
      this.deviceTypeController.createDeviceTypeUsingPOST(newDeviceType).subscribe((resp) => {
        const createdDeviceType = {
          deviceType: resp.deviceType,
          deviceTypeId: resp.deviceTypeId,
          deviceTypeName: resp.deviceTypeName,
          initConfigStatus: resp.initConfigStatus
        };
        this.intercom.publish('selectedDevice', createdDeviceType);
        this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      });
    }
  }

  ngOnInit(): void {
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      deviceType: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > New Device Type');
    this.intercom.setSelectedModule('device-mgmt');
  }

  getformControls() {
    return this.newDeviceForm.controls;
  }

  onMapClicked() {
    console.log(this.mapEnabled);
    this.mapEnabled = !this.mapEnabled;
  }

  updateSearchModel($event: string) {
    const text = $event.toLowerCase();
    if (text) {
      // this.filteredContents = this.allContents.filter(user => {
      //   let isMatched = false;
      //   this.filterDataKeys.forEach(fdk => {
      //     if ((user[fdk] || '').toLowerCase().includes(text)) {
      //       isMatched = true;
      //     }
      //   });
      //   return isMatched;
      // });
    } else {
      this.filteredContents = null;
    }
  }

  selectHandler(row: any) {
    this.selection.toggle(row);
  }

  afterSelectingDeviceType(label){
    this.deviceType = label;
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
