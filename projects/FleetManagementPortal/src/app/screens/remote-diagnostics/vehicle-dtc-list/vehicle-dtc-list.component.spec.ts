import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleDtcListComponent } from './vehicle-dtc-list.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MatProgressButtonsModule } from 'mat-progress-buttons';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { RouterTestingModule } from '@angular/router/testing';
import { DtcControllerService, VehiclesDTO, ResetDtcDto,
        TriggerUpdateServiceForVehicleService, CurrentStatusOfUpdateForVehicleService, VehiclesUpdateDataService } from 'api-lib';
import { ErrorHandlingService, SnackBarService, TimeZoneService, Page, CryptoServiceService } from 'common-lib';
import { CommonModule } from '@angular/common';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';

const regions = {
  "Maharashtra": {
      "latitude": "19.7515",
      "longitude": "75.7139",
      "radius": "500"
  },
  "Uttar Pradesh": {
      "latitude": "26.8467",
      "longitude": "80.9462",
      "radius": "500"
  },
  "Karnataka": {
      "latitude": "15.3173",
      "longitude": "75.7139",
      "radius": "500"
  },
  "Gujarat": {
      "latitude": "22.2587",
      "longitude": "71.1924",
      "radius": "500"
  },
  "Bihar": {
      "latitude": "25.0961",
      "longitude": "85.3131",
      "radius": "500"
  }
};
const config: any = {
  "basePath": "http://52.140.99.42:8096",
  "profileServiceBasePath": "http://52.140.99.42:8086",
  "vehicleServiceBasePath": "http://52.140.99.42:8088",
  "trackingServiceBasePath": "http://52.140.99.42:5001",
  "diagnosticServiceBasePath": "http://52.140.99.42:8089",
  "maintenanceServiceBasePath": "http://52.140.99.42:8099",
  "vehicleStateServiceBasePath": "http://52.140.99.42:8098",
  "otaServiceBasePath": "http://52.172.191.50:9503/api",
  "mapKey": "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA",
  "mapCenter": [79.088, 21.145],
  "trackingApiInterval": 5,
  "otaStatusCheckInterval": 5,
  "productionMode": false
};

class MockDtcControllerServiceSuccess {
  getRegions() {
      return of(regions);
  }
  
  getAllVehicleActiveDTCUsingGET(page?: number, size?: number, sort?: Array<string>, observe?: 'response') {
      return of({'body':[
        {"vehicleId":10,"capacity":20.0,"chassisNo":"23423432349","createdAt":"2020-05-26T10:07:56.000+0000","createdBy":"root","engineNo":"2321323231234","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":140.0,"onboardingDate":"2020-05-26T10:07:56.000+0000","registrationDate":"2020-05-26T10:07:56.000+0000","registrationNo":"MH18KP7633","seats":4,"tollClassifi":"tc3","updatedAt":"2020-05-26T10:07:56.000+0000","updatedBy":"root","vin":"62364636478","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":4,"dtcList":[{"dtcId":14,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Engine Temp too high","troubleCode":"A3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6a","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":15,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Voltage out of bounds","troubleCode":"B3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6b","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":16,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Air pressure too low","troubleCode":"C3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6c","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":17,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"NOx level too high","troubleCode":"D3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}}]},{"vehicleId":123,"capacity":20.0,"chassisNo":"23423432347","createdAt":"2020-05-26T10:07:56.000+0000","createdBy":"root","engineNo":"2321323231235","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":40.0,"onboardingDate":"2020-05-26T10:07:56.000+0000","registrationDate":"2020-05-26T10:07:56.000+0000","registrationNo":"MH18KP7634","seats":4,"tollClassifi":"tc5","updatedAt":"2020-05-26T10:07:56.000+0000","updatedBy":"root","vin":"62364636466","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":4,"dtcList":[{"dtcId":29,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"NOx level too high","troubleCode":"D3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6d","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":29,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":123,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":28,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Air pressure too low","troubleCode":"C3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6c","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":28,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6c","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU5","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":123,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":27,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Voltage out of bounds","troubleCode":"B3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6b","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":27,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6b","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU4","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":123,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":26,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Engine Temp too high","troubleCode":"A3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6a","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":26,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd77-544357bcca6a","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU3","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":123,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}}]},{"vehicleId":789,"capacity":20.0,"chassisNo":"23423432345","createdAt":"2020-05-26T10:07:56.000+0000","createdBy":"root","engineNo":"2321323231298","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":180.0,"onboardingDate":"2020-05-26T10:07:56.000+0000","registrationDate":"2020-05-26T10:07:56.000+0000","registrationNo":"MH14PF8080","seats":4,"tollClassifi":"tc7","updatedAt":"2020-05-26T10:07:56.000+0000","updatedBy":"root","vin":"62364636376","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":4,"dtcList":[{"dtcId":9,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"NOx level too high","troubleCode":"D3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6d","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":9,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":8,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Air pressure too low","troubleCode":"C3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6c","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":8,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6c","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU5","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":7,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Voltage out of bounds","troubleCode":"B3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6b","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":7,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6b","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU4","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":6,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Engine Temp too high","troubleCode":"A3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6a","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":6,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6a","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU3","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}}]},{"vehicleId":8,"capacity":20.0,"chassisNo":"C123123KLLKM","createdAt":"2020-05-27T08:52:06.000+0000","createdBy":null,"engineNo":"engine123","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":156.0,"onboardingDate":"2020-05-14T21:27:44.000+0000","registrationDate":"2020-05-14T21:27:44.000+0000","registrationNo":"MH12TE1234","seats":4,"tollClassifi":"Toll1TEST","updatedAt":"2020-05-27T08:52:06.000+0000","updatedBy":null,"vin":"VINTest","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":0,"dtcList":[]},{"vehicleId":23,"capacity":20.0,"chassisNo":"1234555","createdAt":"2020-06-05T14:29:05.000+0000","createdBy":null,"engineNo":"123456","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":111.0,"onboardingDate":"2020-06-05T21:27:44.000+0000","registrationDate":"2020-06-05T21:27:44.000+0000","registrationNo":"MH1234123","seats":4,"tollClassifi":"Toll1","updatedAt":"2020-06-05T14:29:05.000+0000","updatedBy":null,"vin":"@#$","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":0,"dtcList":[]}
        ]});
  }

  getDtcByAreaUsingGET(lat: string, longi: string, radius: string, page?: number, size?: number, sort?: Array<string>, observe?: 'response') {
    return of([{"vehicleId":10,"capacity":20.0,"chassisNo":"23423432349","createdAt":"2020-05-26T10:07:56.000+0000","createdBy":"root","engineNo":"2321323231234","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":140.0,"onboardingDate":"2020-05-26T10:07:56.000+0000","registrationDate":"2020-05-26T10:07:56.000+0000","registrationNo":"MH18KP7633","seats":4,"tollClassifi":"tc3","updatedAt":"2020-05-26T10:07:56.000+0000","updatedBy":"root","vin":"62364636478","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":4,"dtcList":[{"dtcId":14,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Engine Temp too high","troubleCode":"A3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6a","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":15,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Voltage out of bounds","troubleCode":"B3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6b","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":16,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Air pressure too low","troubleCode":"C3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6c","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":17,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"NOx level too high","troubleCode":"D3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":17,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd74-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":10,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}}]},{"vehicleId":789,"capacity":20.0,"chassisNo":"23423432345","createdAt":"2020-05-26T10:07:56.000+0000","createdBy":"root","engineNo":"2321323231298","make":"Volkswagen","model":"Vento","noOfAxle":4,"odoOnboarding":180.0,"onboardingDate":"2020-05-26T10:07:56.000+0000","registrationDate":"2020-05-26T10:07:56.000+0000","registrationNo":"MH14PF8080","seats":4,"tollClassifi":"tc7","updatedAt":"2020-05-26T10:07:56.000+0000","updatedBy":"root","vin":"62364636376","year":2015,"tblManufacturer":{"createdAt":null,"createdBy":null,"manufaturerName":"TataMotors","updatedAt":null,"updatedBy":null,"isActive":true,"tblVehicles":null,"manufaturerId":1},"isActive":true,"tblVehicleType":{"vehicleTypeId":1,"createdAt":null,"createdBy":null,"description":null,"updatedAt":null,"updatedBy":null,"vehicleType":"CAR","isActive":true,"tblVehicles":null},"activeDTOCount":4,"dtcList":[{"dtcId":9,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"NOx level too high","troubleCode":"D3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6d","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":9,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6d","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU6","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":8,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Air pressure too low","troubleCode":"C3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6c","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":8,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6c","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU5","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":7,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Voltage out of bounds","troubleCode":"B3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6b","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":7,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6b","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU4","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}},{"dtcId":6,"createdAt":"2019-05-05T12:59:33.999+0000","createdBy":null,"deleted":null,"description":"Engine Temp too high","troubleCode":"A3245","dtcReadingSession":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6a","errorCode":null,"isActive":true,"isDirty":null,"lastTimestamp":"2019-05-25T12:59:33.999+0000","ocuranceCount":1,"tiMessage":null,"updatedAt":"2019-05-29T12:59:33.999+0000","updatedBy":null,"ecuId":{"ecuId":6,"busId":null,"createdAt":null,"createdBy":null,"dynamicId":"bf7d4784-6c14-45ff-bd72-544357bcca6a","ecuVariant":null,"isActive":true,"isDirty":null,"logicalLinkName":null,"name":"ECU3","updatedAt":null,"updatedBy":null,"dtcList":null,"vehicleId":789,"parametersList":null},"vehicleRegNo":null,"vehicleId":null,"status":{"statusId":2,"createdAt":null,"createdBy":null,"description":"DTC pending for reset","statusData":"pending","updatedAt":null,"updatedBy":null,"ecuAuditsList":null,"manufacturerList":null,"vehicleList":null}}]}]);
  }
}
class MockTriggerUpdateServiceForVehicleServiceSuccess {

}
class MockCurrentStatusOfUpdateForVehicleServiceSuccess {

}
class MockVehiclesUpdateDataServiceSuccess {

}

fdescribe('VehicleDtcListComponent', () => {
  let component: VehicleDtcListComponent;
  let fixture: ComponentFixture<VehicleDtcListComponent>;
  let cryptoService: CryptoServiceService;
  let errorHandlingService: ErrorHandlingService;
  let input: Element;

  const setup = async (mockDtcControllerService, mockTriggerUpdateServiceForVehicleService,
                       mockCurrentStatusOfUpdateForVehicleService, mockVehiclesUpdateDataService) => {

    TestBed.configureTestingModule({
      declarations: [ VehicleDtcListComponent ],
      imports: [
        NgbModule,
        CommonModule,
        SharedMaterialLibModule,
        CommonLibModule,
        NgxDatatableModule,
        ReactiveFormsModule,
        FormsModule,
        MatProgressButtonsModule,
        RouterTestingModule,
        BrowserAnimationsModule
      ],
      providers: [
                  { provide: DtcControllerService, useClass: mockDtcControllerService },
                  { provide: TriggerUpdateServiceForVehicleService, useClass: mockTriggerUpdateServiceForVehicleService },
                  { provide: CurrentStatusOfUpdateForVehicleService, useClass: mockCurrentStatusOfUpdateForVehicleService },
                  { provide: VehiclesUpdateDataService, useClass: mockVehiclesUpdateDataService },
                 ]
    })
    .compileComponents();

    let store = {};
    const mockLocalStorage = {
      getItem: (key: string): string => {
        return key in store ? store[key] : null;
      },
      setItem: (key: string, value: string) => {
        store[key] = `${value}`;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      }
    };
    spyOn(localStorage, 'getItem')
      .and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem')
      .and.callFake(mockLocalStorage.setItem);
    spyOn(localStorage, 'removeItem')
      .and.callFake(mockLocalStorage.removeItem);
    spyOn(localStorage, 'clear')
      .and.callFake(mockLocalStorage.clear);

    localStorage.setItem('config', config);
    cryptoService = TestBed.get(CryptoServiceService);
    spyOn(cryptoService, 'decryptData').and.returnValue(config);

    fixture = TestBed.createComponent(VehicleDtcListComponent);
    component = fixture.componentInstance;
    errorHandlingService = TestBed.get(ErrorHandlingService);
    // input = fixture.debugElement.query(By.css('#mat-checkbox-2-input')).nativeElement;
    fixture.detectChanges();
  };

  it('should create', () => {
    setup(MockDtcControllerServiceSuccess, MockTriggerUpdateServiceForVehicleServiceSuccess,
          MockCurrentStatusOfUpdateForVehicleServiceSuccess, MockVehiclesUpdateDataServiceSuccess);
    expect(component).toBeTruthy();
  });

  it('should select vehicle row', () => {
    setup(MockDtcControllerServiceSuccess, MockTriggerUpdateServiceForVehicleServiceSuccess,
          MockCurrentStatusOfUpdateForVehicleServiceSuccess, MockVehiclesUpdateDataServiceSuccess);
    const checkbox = fixture.debugElement.nativeElement.querySelector('.datatable-row-even mat-checkbox label');
    checkbox.click();
    fixture.detectChanges();
    expect(component.selected.length).toBeGreaterThan(0);
  });

  it(`should select all vehicle rows`, () => {
    setup(MockDtcControllerServiceSuccess, MockTriggerUpdateServiceForVehicleServiceSuccess,
      MockCurrentStatusOfUpdateForVehicleServiceSuccess, MockVehiclesUpdateDataServiceSuccess);

    const checkbox = fixture.debugElement.nativeElement.querySelector('.datatable-header-cell mat-checkbox label');
    checkbox.click();
    fixture.detectChanges();
    expect(component.selected.length).toEqual(component.rows.length);
    // fixture.whenStable().then(() => {
    //   // expect(component.selectedData.length).toEqual(component.booking.briefLines.length);
    //   checkbox.click();
    // });
  });

  it('should reset all DTC', () => {
    setup(MockDtcControllerServiceSuccess, MockTriggerUpdateServiceForVehicleServiceSuccess,
        MockCurrentStatusOfUpdateForVehicleServiceSuccess, MockVehiclesUpdateDataServiceSuccess);
    const checkbox = fixture.debugElement.nativeElement.querySelector('.datatable-header-cell mat-checkbox label');
    checkbox.click();
    fixture.detectChanges();
    component.resetDtc();
    // expect(component.selected.length).toEqual(component.rows.length);
  });
});
