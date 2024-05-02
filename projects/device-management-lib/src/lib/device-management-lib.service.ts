import { Injectable } from '@angular/core';
import { DeviceTypeControllerService, DeviceTypeRequestDTO,
   HardwareManifestJson, OtaTypeResourceService, WriteBackCommandsDTO } from 'api-lib';
import { ProtocolResourceService } from 'api-lib';
import { Observable, Subscription, map, tap } from 'rxjs';
import { IntercomService, MenuService, UserAuthority } from 'common-lib';

@Injectable({
  providedIn: 'root'
})
export class DeviceManagementLibService {

  constructor(private deviceTypeController: DeviceTypeControllerService,
    private otaTypeResourceService: OtaTypeResourceService,
              private protocolResourceService: ProtocolResourceService
            ,    private intercom: IntercomService,
          ) { }


  selectedCustomerSubscription: Subscription;
  selectedCustomerId;

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  getDeviceTypeList() {
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.selectedCustomerId = data.customerId;
    if (this.selectedCustomerId) {
    this.deviceTypeController.getDeviceTypesUsingGET(this.selectedCustomerId, 1, 1000).subscribe((resp) => {
      console.log('Device Type Controller List from API', resp);
      return resp;
    });
  }
});
  }

  saveDeviceType(deviceType: string, deviceTypeName: string) {
    let deviceTypeRequestDTO: DeviceTypeRequestDTO | any;
    deviceTypeRequestDTO = {
      deviceType,
      deviceTypeName
    };
    this.deviceTypeController.createDeviceTypeUsingPOST(deviceTypeRequestDTO).subscribe((resp) => {
      return resp;
    });
  }

  getDeviceTypeByID(deviceTypeId: number) {
    this.deviceTypeController.getDeviceTypeByIdUsingGET(deviceTypeId).subscribe((deviceTypeResponseDTO) => {
      return deviceTypeResponseDTO;
    });
  }
  getProtocolList(): Observable<{ protocolName: string, protocolId: number }[]> {
    return this.protocolResourceService.getAllVehicleProtocolUsingGET().pipe(
      map(response => response.content.map(protocol => ({ protocolName: protocol.protocolName, protocolId: protocol.protocolId }))),
      tap(protocols => console.log('Protocols:', protocols))
    );
  }
  getOTAListList(): Observable<{ otaTypeId: number, otaTypeName: string }[]> {
    return this.otaTypeResourceService.getAllOtaTypeUsingGET().pipe(
      map(response => response.content.map(otaType => ({ otaTypeId: otaType.otaTypeId, otaTypeName: otaType.otaTypeName }))),
      tap(otaTypes => console.log('OTA Types:', otaTypes))
    );
  }
  // To upload hardware components --> mapHardwareComponentsToDeviceTypeUsingPOST
  // To upload writeback commands --> mapWriteBackCommandsToDeviceTypeUsingPOST
  // To get hardware components --> getHardwareComponentsForDeviceTypeUsingGET
  // To get writeback commands --> getWbCommandsForDeviceTypeUsingGET

  // Please update the below method appropriately for your need

  // Request : deviceTypeId: number, hardwareComponents: Array<HardwareManifestJson>
  saveHardwareComponentsToDeviceTypeByID(deviceTypeId: number, hardwareComponents: Array<HardwareManifestJson>) {
    // write a business logic
    // let hardwareComponents:  Array<HardwareManifestJson> | any;
    // hardwareComponents = {

    // }

    this.deviceTypeController.mapHardwareComponentsToDeviceTypeUsingPOST(hardwareComponents, deviceTypeId).subscribe((resp) => {
      return resp;
    });
  }

  // Request : id: number, writeBackCommand: Array<WriteBackCommandsDTO>
  saveWriteBackCommandsToDeviceTypeByID(deviceTypeId: number, writeBackCommand: Array<WriteBackCommandsDTO>) {
    // write a business logic
    this.deviceTypeController.mapWriteBackCommandsToDeviceTypeUsingPOST(deviceTypeId, writeBackCommand).subscribe((resp) => {
      return resp;
    });
  }

  // Response : Array<WriteBackCommandsResponseDTO>
  getDeviceTypeWBCommandsByID(deviceTypeId: number) {
    this.deviceTypeController.getWbCommandsForDeviceTypeUsingGET(deviceTypeId).subscribe((resp) => {
      // write a business logic
      return resp;
    });
  }

  // Response : Array<HardwareManifestComponentResponseDTO>
  getDeviceTypeHardwareComponentsByID(deviceTypeId: number) {
    this.deviceTypeController.getHardwareComponentsForDeviceTypeUsingGET(deviceTypeId).subscribe((resp) => {
      // write a business logic
      return resp;
    });
  }

}
