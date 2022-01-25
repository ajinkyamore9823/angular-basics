import { Injectable } from '@angular/core';
import { DeviceTypeControllerService, DeviceTypeRequestDTO, HardwareManifestJson, WriteBackCommandsDTO } from 'api-lib';

@Injectable({
  providedIn: 'root'
})
export class DeviceManagementLibService {

  constructor(private deviceTypeController: DeviceTypeControllerService) { }

  getDeviceTypeList() {
    this.deviceTypeController.getDeviceTypesUsingGET().subscribe((resp) => {
      console.log('Device Type Controller List from API', resp);
      return resp;
    });
  }

  saveDeviceType(deviceType: string, deviceTypeName: string) {
    let deviceTypeRequestDTO: DeviceTypeRequestDTO | any;
    deviceTypeRequestDTO = {
      deviceType,
      deviceTypeName
    }
    this.deviceTypeController.createDeviceTypeUsingPOST(deviceTypeRequestDTO).subscribe((resp) => {
      return resp;
    });
  }

  getDeviceTypeByID(deviceTypeId: number) {
    this.deviceTypeController.getDeviceTypeByIdUsingGET(deviceTypeId).subscribe((deviceTypeResponseDTO) => {
      return deviceTypeResponseDTO;
    });
  }

  //To upload hardware components --> mapHardwareComponentsToDeviceTypeUsingPOST
  //To upload writeback commands --> mapWriteBackCommandsToDeviceTypeUsingPOST
  //To get hardware components --> getHardwareComponentsForDeviceTypeUsingGET
  //To get writeback commands --> getWbCommandsForDeviceTypeUsingGET
  
  // Please update the below method appropriately for your need

  //Request : deviceTypeId: number, hardwareComponents: Array<HardwareManifestJson>
  saveHardwareComponentsToDeviceTypeByID(deviceTypeId: number, hardwareComponents: Array<HardwareManifestJson>) {
    // write a business logic
    // let hardwareComponents:  Array<HardwareManifestJson> | any;
    // hardwareComponents = {

    // }

    this.deviceTypeController.mapHardwareComponentsToDeviceTypeUsingPOST(hardwareComponents, deviceTypeId).subscribe((resp) => {
      return resp;
    });
  }

  //Request : id: number, writeBackCommand: Array<WriteBackCommandsDTO>
  saveWriteBackCommandsToDeviceTypeByID(deviceTypeId: number, writeBackCommand: Array<WriteBackCommandsDTO>) {
    // write a business logic
    this.deviceTypeController.mapWriteBackCommandsToDeviceTypeUsingPOST(deviceTypeId, writeBackCommand).subscribe((resp) => {
      return resp;
    });
  }  

  //Response : Array<WriteBackCommandsResponseDTO>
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
