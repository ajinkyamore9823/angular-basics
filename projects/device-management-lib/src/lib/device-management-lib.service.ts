import { Injectable } from '@angular/core';
import { DeviceTypeControllerService, DeviceTypeRequestDTO } from 'api-lib';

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
}
