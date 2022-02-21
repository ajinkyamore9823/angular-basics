import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';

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

  deviceTypeOptions: object[] = [];
  deviceType: any = false;

  hardwareComponentsOptions: object[] = [];
  harwareComponent: any = false;
  harwarePosition: any = false;

  mapEnabled = false;
  showTable = false;

  displayedColumns: string[] = [ 'select', 'position', 'name', 'weight', 'symbol' ];
  dataSource = new MatTableDataSource<any>(ELEMENT_DATA);
  selection = new SelectionModel <any> (true, []);
  selectedCustomer;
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
    private deviceController: DeviceControllerService,
    private deviceGroupController: DeviceGroupControllerService,
  ) {}

  saveDevice() {
    if (this.getformControls()) {
      const newDeviceType = {
        deviceType: this.getformControls().deviceType.value,
        deviceTypeName: this.getformControls().deviceTypeName.value
      };
      const params = {
        customerId: parseInt(this.selectedCustomer.customerId, 0),
        description: this.getformControls().deviceType.value,
        deviceTypeId: parseInt(this.deviceType.deviceTypeId, 0),
        devices: [],
        groupName: this.getformControls().deviceType.value,
        searchCriteria: {
          hardwareId: this.harwareComponent.hardwareId,
          hardwarePosition: this.harwarePosition.hardwarePosition,
          customerId: this.selectedCustomer.customerId,
          deviceTypeId: this.deviceType.deviceTypeId
        }
      };
      this.deviceGroupController.createDeviceGroupUsingPOST(params as any).subscribe((resp) => {
        console.log('RES: ', resp);
        // this.intercom.publish('selectedDevice', createdDeviceType);
        // this.router.navigateByUrl('/screens/device-mgmt/device-type/' + resp.deviceTypeId);
      });
    }
  }

  ngOnInit(): void {
    this.deviceTypeController.getDeviceTypesUsingGET().subscribe((resp: any) => {
      this.deviceTypeOptions = resp.content;
    });
    this.newDeviceForm = new FormGroup({
      deviceTypeName: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(50), Validators.minLength(3)]),
      deviceGroupDescription: new FormControl(null,
        [Validators.required, Validators.pattern(new RegExp(/^[a-zA-Z]+$/)), Validators.maxLength(250), Validators.minLength(3)]),
    });
    this.intercom.publish('breadcrumb', 'Device Type Management > New Device Type');
    this.intercom.setSelectedModule('device-mgmt');
    this.intercom.getISub('selectedCustomer').subscribe(customer => {
      this.selectedCustomer = customer;
    });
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
      this.filteredContents = ELEMENT_DATA.filter(user => {
        let isMatched = false;
        Object.keys(ELEMENT_DATA[0]).forEach(fdk => {
          if ((user[fdk] || '').toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredContents = null;
    }
  }

  selectHandler(row: any) {
    this.selection.toggle(row);
  }

  afterSelectingDeviceType(label) {
    this.deviceType = label;
    this.deviceTypeController
      .getHardwareComponentsForDeviceTypeUsingGET(label.deviceTypeId)
      .subscribe(d => {
        this.hardwareComponentsOptions = d;
      });
  }


  afterSelectingHardwareComponent(label) {
    this.harwareComponent = label;
  }

  afterSelectingHardwarePosition(label) {
    this.harwarePosition = label;
  }

  onGoClicked() {
    this.showTable = true;
    const hardwareId = this.harwareComponent.hardwareId;
    const hardwarePosition = this.harwarePosition.hardwarePosition;
    this.deviceController.getDeviceDetailsBySearchCriteriaUsingPOST({
      customerId: this.selectedCustomer.customerId,
      deviceTypeId: this.deviceType.deviceTypeId,
      ...{ hardwareId },
      ...{ hardwarePosition }
    }).subscribe(d => {
      console.log('D: ', d);
    });
  }

  afterPageSelected(page){
    console.log(page);
  }

}
