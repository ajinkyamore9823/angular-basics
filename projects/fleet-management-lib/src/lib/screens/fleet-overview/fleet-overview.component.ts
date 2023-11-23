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
  selector: 'lib-fleet-overview',
  templateUrl: './fleet-overview.component.html',
  styleUrls: ['./fleet-overview.component.scss']
})
export class FleetOverviewComponent implements OnInit, AfterViewInit {
  selectedDeviceDetails;
  selectedVehicleLocation: any = {};
  currentDistanceTrips = 0;
  deviceTypeOptions = [
    {
      fleetName: 'Transportation Fleet 1',
      total: 12,
      active: 5,
      available: 6,
      unavailable: 1,
      upToDate: 8,
      scheduled: 2,
      due: 1,
      overDue: 1,
      currentDistance: 25034,
      currentTrips: 4900,
      fuelCosts: [
        {
          "name": "Jan",
          "value": 250
        },
        {
          "name": "Feb",
          "value": 400
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 50
        },
        {
          "name": "May",
          "value": 175
        }
      ],
      serviceCosts: [
        {
          "name": "Jan",
          "value": 250
        },
        {
          "name": "Feb",
          "value": 400
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 50
        },
        {
          "name": "May",
          "value": 175
        }
      ],
      distanceTrips: [
        {
          "name": "Jan",
          "series": [
            {
              "name": "trip count",
              "value": 1000
            },
            {
              "name": "distance",
              "value": 5600
            }
          ]
        },
        {
          "name": "Feb",
          "series": [
            {
              "name": "trip count",
              "value": 1235
            },
            {
              "name": "distance",
              "value": 6278
            }
          ]
        },
        {
          "name": "March",
          "series": [
            {
              "name": "trip count",
              "value": 789
            },
            {
              "name": "distance",
              "value": 2899
            }
          ]
        },
        {
          "name": "April",
          "series": [
            {
              "name": "trip count",
              "value": 1030
            },
            {
              "name": "distance",
              "value": 5567
            }
          ]
        },
        {
          "name": "May",
          "series": [
            {
              "name": "trip count",
              "value": 846
            },
            {
              "name": "distance",
              "value": 4690
            }
          ]
        }
      ],
      vehicles: [
        {
          "deviceId": 110001,
          "vin": "ZDMGAHRWXKB000301",
          "createdAt": "2022-01-19T11:48:16.000+0000",
          "dateAdded": "2021-12-10T10:40:24.000+0000",
          "serialNo": "Device110001",
          "title": "Device110001",
          "logicalDeviceId": "assanqnycncs110001",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.81938611,
          "longitude": 138.98319065,
          "id": 110001,
          "deleted": false
        },
        {
          "deviceId": 110002,
          "vin": "ZDMGAHRWXKB000309",
          "createdAt": "2022-01-23T18:21:42.000+0000",
          "dateAdded": "2021-10-25T05:25:28.000+0000",
          "serialNo": "Device110002",
          "title": "Device110002",
          "logicalDeviceId": "assanqnycncs110002",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.05317236,
          "longitude": 139.09678877,
          "id": 110002,
          "deleted": false
        },
        {
          "deviceId": 110003,
          "vin": "MAT907086JNL00219",
          "createdAt": "2022-02-07T05:37:14.000+0000",
          "dateAdded": "2021-10-29T06:19:04.000+0000",
          "serialNo": "Device110003",
          "title": "Device110003",
          "logicalDeviceId": "assanqnycncs110003",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.41450289,
          "longitude": 139.78143049,
          "id": 110003,
          "deleted": false
        },
        {
          "deviceId": 110004,
          "vin": "ZDMGAHRWXKB000123",
          "createdAt": "2022-03-19T21:17:18.000+0000",
          "dateAdded": "2022-01-02T05:21:13.000+0000",
          "serialNo": "Device110004",
          "title": "Device110004",
          "logicalDeviceId": "assanqnycncs110004",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.76145502,
          "longitude": 139.16479122,
          "id": 110004,
          "deleted": false
        },
        {
          "deviceId": 110005,
          "vin": "ZDMGAHRWXKB000310",
          "createdAt": "2022-03-04T23:34:08.000+0000",
          "dateAdded": "2021-12-13T21:59:51.000+0000",
          "serialNo": "Device110005",
          "title": "Device110005",
          "logicalDeviceId": "assanqnycncs110005",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.30000727,
          "longitude": 138.54478754,
          "id": 110005,
          "deleted": false
        },
        {
          "deviceId": 110006,
          "vin": "MAT904086JNL10301",
          "createdAt": "2022-02-20T04:53:35.000+0000",
          "dateAdded": "2021-11-18T16:13:24.000+0000",
          "serialNo": "Device110006",
          "title": "Device110006",
          "logicalDeviceId": "assanqnycncs110006",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.00188014,
          "longitude": 139.363246,
          "id": 110006,
          "deleted": false
        },
        {
          "deviceId": 110007,
          "vin": "4AAVZ23S9A5903460",
          "createdAt": "2022-03-23T22:55:17.000+0000",
          "dateAdded": "2022-01-08T03:45:12.000+0000",
          "serialNo": "Device110007",
          "title": "Device110007",
          "logicalDeviceId": "assanqnycncs110007",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.28045869,
          "longitude": 139.14947898,
          "id": 110007,
          "deleted": false
        },
        {
          "deviceId": 110008,
          "vin": "ZDMGAHRWXKB000311",
          "createdAt": "2022-03-16T15:15:33.000+0000",
          "dateAdded": "2021-10-02T19:41:52.000+0000",
          "serialNo": "Device110008",
          "title": "Device110008",
          "logicalDeviceId": "assanqnycncs110008",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.01039864,
          "longitude": 139.00549646,
          "id": 110008,
          "deleted": false
        },
        {
          "deviceId": 110009,
          "vin": "ZDMGAHRWXKB000312",
          "createdAt": "2022-01-29T01:06:30.000+0000",
          "dateAdded": "2021-10-19T08:04:07.000+0000",
          "serialNo": "Device110009",
          "title": "Device110009",
          "logicalDeviceId": "assanqnycncs110009",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.0770956,
          "longitude": 139.71579374,
          "id": 110009,
          "deleted": false
        },
        {
          "deviceId": 110010,
          "vin": "ZDMGAHRWXKB000313",
          "createdAt": "2022-03-02T06:35:47.000+0000",
          "dateAdded": "2021-10-31T06:45:40.000+0000",
          "serialNo": "Device110010",
          "title": "Device110010",
          "logicalDeviceId": "assanqnycncs110010",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.07955397,
          "longitude": 139.36636221,
          "id": 110010,
          "deleted": false
        },
        {
          "deviceId": 110011,
          "vin": "ZDMGAHRWXKB000122",
          "createdAt": "2022-04-07T12:31:07.000+0000",
          "dateAdded": "2021-10-24T21:12:53.000+0000",
          "serialNo": "Device110011",
          "title": "Device110011",
          "logicalDeviceId": "assanqnycncs110011",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.88235112,
          "longitude": 139.05567323,
          "id": 110011,
          "deleted": false
        },
        {
          "deviceId": 110012,
          "vin": "SB1AAVZ23S9A5903",
          "createdAt": "2022-02-22T11:01:08.000+0000",
          "dateAdded": "2021-11-13T19:52:38.000+0000",
          "serialNo": "Device110012",
          "title": "Device110012",
          "logicalDeviceId": "assanqnycncs110012",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.59837456,
          "longitude": 139.48876695,
          "id": 110012,
          "deleted": false
        }]
    },
    {
      fleetName: 'Transportation Fleet 2',
      total: 18,
      active: 11,
      available: 4,
      unavailable: 3,
      upToDate: 9,
      scheduled: 3,
      due: 4,
      overDue: 2,
      fuelCosts: [
        {
          "name": "Jan",
          "value": 175
        },
        {
          "name": "Feb",
          "value": 50
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 400
        },
        {
          "name": "May",
          "value": 200
        }
      ],
      serviceCosts: [
        {
          "name": "Jan",
          "value": 167
        },
        {
          "name": "Feb",
          "value": 320
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 395
        },
        {
          "name": "May",
          "value": 245
        }
      ],
      currentDistance: 20034,
      currentTrips: 4083,
      distanceTrips: [
        {
          "name": "Jan",
          "series": [
            {
              "name": "trip count",
              "value": 1000
            },
            {
              "name": "distance",
              "value": 4600
            }
          ]
        },
        {
          "name": "Feb",
          "series": [
            {
              "name": "trip count",
              "value": 1035
            },
            {
              "name": "distance",
              "value": 5278
            }
          ]
        },
        {
          "name": "March",
          "series": [
            {
              "name": "trip count",
              "value": 689
            },
            {
              "name": "distance",
              "value": 1899
            }
          ]
        },
        {
          "name": "April",
          "series": [
            {
              "name": "trip count",
              "value": 903
            },
            {
              "name": "distance",
              "value": 4567
            }
          ]
        },
        {
          "name": "May",
          "series": [
            {
              "name": "trip count",
              "value": 456
            },
            {
              "name": "distance",
              "value": 3690
            }
          ]
        }
      ],
      vehicles: [
        {
          "deviceId": 110001,
          "vin": "ZDMGAHRWXKB000301",
          "createdAt": "2022-01-19T11:48:16.000+0000",
          "dateAdded": "2021-12-10T10:40:24.000+0000",
          "serialNo": "Device110001",
          "title": "Device110001",
          "logicalDeviceId": "assanqnycncs110001",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.81938611,
          "longitude": 138.98319065,
          "id": 110001,
          "deleted": false
        },
        {
          "deviceId": 110002,
          "vin": "ZDMGAHRWXKB000309",
          "createdAt": "2022-01-23T18:21:42.000+0000",
          "dateAdded": "2021-10-25T05:25:28.000+0000",
          "serialNo": "Device110002",
          "title": "Device110002",
          "logicalDeviceId": "assanqnycncs110002",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.05317236,
          "longitude": 139.09678877,
          "id": 110002,
          "deleted": false
        },
        {
          "deviceId": 110003,
          "vin": "MAT907086JNL00219",
          "createdAt": "2022-02-07T05:37:14.000+0000",
          "dateAdded": "2021-10-29T06:19:04.000+0000",
          "serialNo": "Device110003",
          "title": "Device110003",
          "logicalDeviceId": "assanqnycncs110003",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.41450289,
          "longitude": 139.78143049,
          "id": 110003,
          "deleted": false
        },
        {
          "deviceId": 110004,
          "vin": "ZDMGAHRWXKB000123",
          "createdAt": "2022-03-19T21:17:18.000+0000",
          "dateAdded": "2022-01-02T05:21:13.000+0000",
          "serialNo": "Device110004",
          "title": "Device110004",
          "logicalDeviceId": "assanqnycncs110004",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.76145502,
          "longitude": 139.16479122,
          "id": 110004,
          "deleted": false
        },
        {
          "deviceId": 110005,
          "vin": "ZDMGAHRWXKB000310",
          "createdAt": "2022-03-04T23:34:08.000+0000",
          "dateAdded": "2021-12-13T21:59:51.000+0000",
          "serialNo": "Device110005",
          "title": "Device110005",
          "logicalDeviceId": "assanqnycncs110005",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.30000727,
          "longitude": 138.54478754,
          "id": 110005,
          "deleted": false
        },
        {
          "deviceId": 110006,
          "vin": "MAT904086JNL10301",
          "createdAt": "2022-02-20T04:53:35.000+0000",
          "dateAdded": "2021-11-18T16:13:24.000+0000",
          "serialNo": "Device110006",
          "title": "Device110006",
          "logicalDeviceId": "assanqnycncs110006",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.00188014,
          "longitude": 139.363246,
          "id": 110006,
          "deleted": false
        },
        {
          "deviceId": 110007,
          "vin": "4AAVZ23S9A5903460",
          "createdAt": "2022-03-23T22:55:17.000+0000",
          "dateAdded": "2022-01-08T03:45:12.000+0000",
          "serialNo": "Device110007",
          "title": "Device110007",
          "logicalDeviceId": "assanqnycncs110007",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.28045869,
          "longitude": 139.14947898,
          "id": 110007,
          "deleted": false
        },
        {
          "deviceId": 110008,
          "vin": "ZDMGAHRWXKB000311",
          "createdAt": "2022-03-16T15:15:33.000+0000",
          "dateAdded": "2021-10-02T19:41:52.000+0000",
          "serialNo": "Device110008",
          "title": "Device110008",
          "logicalDeviceId": "assanqnycncs110008",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.01039864,
          "longitude": 139.00549646,
          "id": 110008,
          "deleted": false
        },
        {
          "deviceId": 110009,
          "vin": "ZDMGAHRWXKB000312",
          "createdAt": "2022-01-29T01:06:30.000+0000",
          "dateAdded": "2021-10-19T08:04:07.000+0000",
          "serialNo": "Device110009",
          "title": "Device110009",
          "logicalDeviceId": "assanqnycncs110009",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.0770956,
          "longitude": 139.71579374,
          "id": 110009,
          "deleted": false
        },
        {
          "deviceId": 110010,
          "vin": "MAT904086JNL10301",
          "createdAt": "2022-03-02T06:35:47.000+0000",
          "dateAdded": "2021-10-31T06:45:40.000+0000",
          "serialNo": "Device110010",
          "title": "Device110010",
          "logicalDeviceId": "assanqnycncs110010",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.07955397,
          "longitude": 139.36636221,
          "id": 110010,
          "deleted": false
        },
        {
          "deviceId": 110011,
          "vin": "ZDMGAHRWXKB000122",
          "createdAt": "2022-04-07T12:31:07.000+0000",
          "dateAdded": "2021-10-24T21:12:53.000+0000",
          "serialNo": "Device110011",
          "title": "Device110011",
          "logicalDeviceId": "assanqnycncs110011",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.88235112,
          "longitude": 139.05567323,
          "id": 110011,
          "deleted": false
        },
        {
          "deviceId": 110012,
          "vin": "SB1AAVZ23S9A5903",
          "createdAt": "2022-02-22T11:01:08.000+0000",
          "dateAdded": "2021-11-13T19:52:38.000+0000",
          "serialNo": "Device110012",
          "title": "Device110012",
          "logicalDeviceId": "assanqnycncs110012",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.59837456,
          "longitude": 139.48876695,
          "id": 110012,
          "deleted": false
        },
        {
          "deviceId": 110013,
          "vin": "MAT408197LNL00227",
          "createdAt": "2022-03-17T13:58:36.000+0000",
          "dateAdded": "2021-10-18T15:23:27.000+0000",
          "serialNo": "Device110013",
          "title": "Device110013",
          "logicalDeviceId": "assanqnycncs110013",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.17307258,
          "longitude": 139.07569822,
          "id": 110013,
          "deleted": false
        },
        {
          "deviceId": 110014,
          "vin": "MEAAVZ23S9A59035",
          "createdAt": "2022-02-27T01:44:43.000+0000",
          "dateAdded": "2021-10-13T12:46:07.000+0000",
          "serialNo": "Device110014",
          "title": "Device110014",
          "logicalDeviceId": "assanqnycncs110014",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.30468689,
          "longitude": 138.58387958,
          "id": 110014,
          "deleted": false
        },
        {
          "deviceId": 110015,
          "vin": "MEAAVZ23S9A59041",
          "createdAt": "2022-04-06T13:19:33.000+0000",
          "dateAdded": "2021-11-10T23:44:21.000+0000",
          "serialNo": "Device110015",
          "title": "Device110015",
          "logicalDeviceId": "assanqnycncs110015",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.02525162,
          "longitude": 138.73784462,
          "id": 110015,
          "deleted": false
        },
        {
          "deviceId": 110016,
          "vin": "MAAAVZ23S9A59037",
          "createdAt": "2022-01-30T15:24:54.000+0000",
          "dateAdded": "2021-11-23T18:04:23.000+0000",
          "serialNo": "Device110016",
          "title": "Device110016",
          "logicalDeviceId": "assanqnycncs110016",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.66099377,
          "longitude": 139.49456043,
          "id": 110016,
          "deleted": false
        },
        {
          "deviceId": 110017,
          "vin": "MZAAVZ23S9A59036",
          "createdAt": "2022-01-20T07:15:16.000+0000",
          "dateAdded": "2021-12-27T06:02:56.000+0000",
          "serialNo": "Device110017",
          "title": "Device110017",
          "logicalDeviceId": "assanqnycncs110017",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.33362296,
          "longitude": 139.64770904,
          "id": 110017,
          "deleted": false
        },
        {
          "deviceId": 110018,
          "vin": "MAT402066FNL10316",
          "createdAt": "2022-03-02T07:17:06.000+0000",
          "dateAdded": "2021-11-16T06:16:19.000+0000",
          "serialNo": "Device110018",
          "title": "Device110018",
          "logicalDeviceId": "assanqnycncs110018",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.35787684,
          "longitude": 139.78391976,
          "id": 110018,
          "deleted": false
        },]
    },
    {
      fleetName: 'Transportation Fleet 3',
      total: 20,
      active: 12,
      available: 6,
      unavailable: 2,
      upToDate: 11,
      scheduled: 4,
      due: 2,
      overDue: 3,
      fuelCosts: [
        {
          "name": "Jan",
          "value": 333
        },
        {
          "name": "Feb",
          "value": 444
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 343
        },
        {
          "name": "May",
          "value": 175
        }
      ],
      serviceCosts: [
        {
          "name": "Jan",
          "value": 111
        },
        {
          "name": "Feb",
          "value": 444
        },
        {
          "name": "March",
          "value": 450
        },
        {
          "name": "April",
          "value": 222
        },
        {
          "name": "May",
          "value": 333
        }
      ],
      currentDistance: 22234,
      currentTrips: 4425,
      distanceTrips: [
        {
          "name": "Jan",
          "series": [
            {
              "name": "trip count",
              "value": 1000
            },
            {
              "name": "distance",
              "value": 4600
            }
          ]
        },
        {
          "name": "Feb",
          "series": [
            {
              "name": "trip count",
              "value": 777
            },
            {
              "name": "distance",
              "value": 3278
            }
          ]
        },
        {
          "name": "March",
          "series": [
            {
              "name": "trip count",
              "value": 889
            },
            {
              "name": "distance",
              "value": 2099
            }
          ]
        },
        {
          "name": "April",
          "series": [
            {
              "name": "trip count",
              "value": 1103
            },
            {
              "name": "distance",
              "value": 6567
            }
          ]
        },
        {
          "name": "May",
          "series": [
            {
              "name": "trip count",
              "value": 656
            },
            {
              "name": "distance",
              "value": 5690
            }
          ]
        }
      ],
      vehicles: [
        {
          "deviceId": 110001,
          "vin": "ZDMGAHRWXKB000301",
          "createdAt": "2022-01-19T11:48:16.000+0000",
          "dateAdded": "2021-12-10T10:40:24.000+0000",
          "serialNo": "Device110001",
          "title": "Device110001",
          "logicalDeviceId": "assanqnycncs110001",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.81938611,
          "longitude": 138.98319065,
          "id": 110001,
          "deleted": false
        },
        {
          "deviceId": 110002,
          "vin": "ZDMGAHRWXKB000309",
          "createdAt": "2022-01-23T18:21:42.000+0000",
          "dateAdded": "2021-10-25T05:25:28.000+0000",
          "serialNo": "Device110002",
          "title": "Device110002",
          "logicalDeviceId": "assanqnycncs110002",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.05317236,
          "longitude": 139.09678877,
          "id": 110002,
          "deleted": false
        },
        {
          "deviceId": 110003,
          "vin": "MAT907086JNL00219",
          "createdAt": "2022-02-07T05:37:14.000+0000",
          "dateAdded": "2021-10-29T06:19:04.000+0000",
          "serialNo": "Device110003",
          "title": "Device110003",
          "logicalDeviceId": "assanqnycncs110003",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.41450289,
          "longitude": 139.78143049,
          "id": 110003,
          "deleted": false
        },
        {
          "deviceId": 110004,
          "vin": "ZDMGAHRWXKB000123",
          "createdAt": "2022-03-19T21:17:18.000+0000",
          "dateAdded": "2022-01-02T05:21:13.000+0000",
          "serialNo": "Device110004",
          "title": "Device110004",
          "logicalDeviceId": "assanqnycncs110004",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.76145502,
          "longitude": 139.16479122,
          "id": 110004,
          "deleted": false
        },
        {
          "deviceId": 110005,
          "vin": "ZDMGAHRWXKB000310",
          "createdAt": "2022-03-04T23:34:08.000+0000",
          "dateAdded": "2021-12-13T21:59:51.000+0000",
          "serialNo": "Device110005",
          "title": "Device110005",
          "logicalDeviceId": "assanqnycncs110005",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.30000727,
          "longitude": 138.54478754,
          "id": 110005,
          "deleted": false
        },
        {
          "deviceId": 110006,
          "vin": "MAT904086JNL10301",
          "createdAt": "2022-02-20T04:53:35.000+0000",
          "dateAdded": "2021-11-18T16:13:24.000+0000",
          "serialNo": "Device110006",
          "title": "Device110006",
          "logicalDeviceId": "assanqnycncs110006",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.00188014,
          "longitude": 139.363246,
          "id": 110006,
          "deleted": false
        },
        {
          "deviceId": 110007,
          "vin": "4AAVZ23S9A5903460",
          "createdAt": "2022-03-23T22:55:17.000+0000",
          "dateAdded": "2022-01-08T03:45:12.000+0000",
          "serialNo": "Device110007",
          "title": "Device110007",
          "logicalDeviceId": "assanqnycncs110007",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.28045869,
          "longitude": 139.14947898,
          "id": 110007,
          "deleted": false
        },
        {
          "deviceId": 110008,
          "vin": "ZDMGAHRWXKB000311",
          "createdAt": "2022-03-16T15:15:33.000+0000",
          "dateAdded": "2021-10-02T19:41:52.000+0000",
          "serialNo": "Device110008",
          "title": "Device110008",
          "logicalDeviceId": "assanqnycncs110008",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.01039864,
          "longitude": 139.00549646,
          "id": 110008,
          "deleted": false
        },
        {
          "deviceId": 110009,
          "vin": "ZDMGAHRWXKB000312",
          "createdAt": "2022-01-29T01:06:30.000+0000",
          "dateAdded": "2021-10-19T08:04:07.000+0000",
          "serialNo": "Device110009",
          "title": "Device110009",
          "logicalDeviceId": "assanqnycncs110009",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.0770956,
          "longitude": 139.71579374,
          "id": 110009,
          "deleted": false
        },
        {
          "deviceId": 110010,
          "vin": "MAT904086JNL10301",
          "createdAt": "2022-03-02T06:35:47.000+0000",
          "dateAdded": "2021-10-31T06:45:40.000+0000",
          "serialNo": "Device110010",
          "title": "Device110010",
          "logicalDeviceId": "assanqnycncs110010",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.07955397,
          "longitude": 139.36636221,
          "id": 110010,
          "deleted": false
        },
        {
          "deviceId": 110011,
          "vin": "ZDMGAHRWXKB000122",
          "createdAt": "2022-04-07T12:31:07.000+0000",
          "dateAdded": "2021-10-24T21:12:53.000+0000",
          "serialNo": "Device110011",
          "title": "Device110011",
          "logicalDeviceId": "assanqnycncs110011",
          "customerId": 1,
          "operationalStatus": "available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.88235112,
          "longitude": 139.05567323,
          "id": 110011,
          "deleted": false
        },
        {
          "deviceId": 110012,
          "vin": "SB1AAVZ23S9A5903",
          "createdAt": "2022-02-22T11:01:08.000+0000",
          "dateAdded": "2021-11-13T19:52:38.000+0000",
          "serialNo": "Device110012",
          "title": "Device110012",
          "logicalDeviceId": "assanqnycncs110012",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.59837456,
          "longitude": 139.48876695,
          "id": 110012,
          "deleted": false
        },
        {
          "deviceId": 110013,
          "vin": "MAT408197LNL00227",
          "createdAt": "2022-03-17T13:58:36.000+0000",
          "dateAdded": "2021-10-18T15:23:27.000+0000",
          "serialNo": "Device110013",
          "title": "Device110013",
          "logicalDeviceId": "assanqnycncs110013",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.17307258,
          "longitude": 139.07569822,
          "id": 110013,
          "deleted": false
        },
        {
          "deviceId": 110014,
          "vin": "ZDMGAHRWXKB000123",
          "createdAt": "2022-02-27T01:44:43.000+0000",
          "dateAdded": "2021-10-13T12:46:07.000+0000",
          "serialNo": "Device110014",
          "title": "Device110014",
          "logicalDeviceId": "assanqnycncs110014",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.30468689,
          "longitude": 138.58387958,
          "id": 110014,
          "deleted": false
        },
        {
          "deviceId": 110015,
          "vin": "MEAAVZ23S9A59041",
          "createdAt": "2022-04-06T13:19:33.000+0000",
          "dateAdded": "2021-11-10T23:44:21.000+0000",
          "serialNo": "Device110015",
          "title": "Device110015",
          "logicalDeviceId": "assanqnycncs110015",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.02525162,
          "longitude": 138.73784462,
          "id": 110015,
          "deleted": false
        },
        {
          "deviceId": 110016,
          "vin": "MAAAVZ23S9A59037",
          "createdAt": "2022-01-30T15:24:54.000+0000",
          "dateAdded": "2021-11-23T18:04:23.000+0000",
          "serialNo": "Device110016",
          "title": "Device110016",
          "logicalDeviceId": "assanqnycncs110016",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.66099377,
          "longitude": 139.49456043,
          "id": 110016,
          "deleted": false
        },
        {
          "deviceId": 110017,
          "vin": "MZAAVZ23S9A59036",
          "createdAt": "2022-01-20T07:15:16.000+0000",
          "dateAdded": "2021-12-27T06:02:56.000+0000",
          "serialNo": "Device110017",
          "title": "Device110017",
          "logicalDeviceId": "assanqnycncs110017",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Connected",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.33362296,
          "longitude": 139.64770904,
          "id": 110017,
          "deleted": false
        },
        {
          "deviceId": 110018,
          "vin": "MAT402066FNL10316",
          "createdAt": "2022-03-02T07:17:06.000+0000",
          "dateAdded": "2021-11-16T06:16:19.000+0000",
          "serialNo": "Device110018",
          "title": "Device110018",
          "logicalDeviceId": "assanqnycncs110018",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "None",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.35787684,
          "longitude": 139.78391976,
          "id": 110018,
          "deleted": false
        },
        {
          "deviceId": 110019,
          "vin": "SB1AVZ23S9A59039",
          "createdAt": "2022-03-27T12:07:27.000+0000",
          "dateAdded": "2021-12-27T14:00:39.000+0000",
          "serialNo": "Device110019",
          "title": "Device110019",
          "logicalDeviceId": "assanqnycncs110019",
          "customerId": 1,
          "operationalStatus": "active",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Degraded",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 36.36372235,
          "longitude": 138.93598817,
          "id": 110019,
          "deleted": false
        },
        {
          "deviceId": 110020,
          "vin": "SCCAAVZ23S9A5904",
          "createdAt": "2022-02-05T10:57:52.000+0000",
          "dateAdded": "2021-12-02T02:05:49.000+0000",
          "serialNo": "Device110020",
          "title": "Device110020",
          "logicalDeviceId": "assanqnycncs110020",
          "customerId": 1,
          "operationalStatus": "not available",
          "operationalStatusAt": "2022-04-17T09:33:45.598+0000",
          "faultStatus": "Out of Service",
          "faultStatusAt": "2022-04-17T09:33:45.598+0000",
          "deviceTypeId": null,
          "deviceType": null,
          "deviceTypeName": null,
          "connectionState": "Offline",
          "connectionStateAt": "2022-04-17T09:33:45.598+0000",
          "locationAt": "2022-04-17T09:33:45.598+0000",
          "latitude": 35.98266246,
          "longitude": 139.74875818,
          "id": 110020,
          "deleted": false
        }
      ]
    }
  ];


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
  showXAxisLabel: boolean = true;
  xAxisLabel: string = 'Month';
  showYAxisLabel: boolean = true;
  yAxisLabel: string = 'Trip Count & Distance';
  xAxisLabel1: string = 'Month';
  yAxisLabel1: string = 'Cost in Dollars';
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
      params: 'Fuel efficiency',
      'remaining life': '98%',
      'vehicle count': 45
    },
    {
      params: 'Downtime',
      'remaining life': '20%',
      'vehicle count': 39
    },
    {
      params: 'Utilisation rate',
      'remaining life': '59%',
      'vehicle count': 39
    },
    {
      params: 'Safety record',
      'remaining life': 'upto 5yrs',
      'vehicle count': 39
    },
    {
      params: 'Vehicle age',
      'remaining life': '34%',
      'vehicle count': 39
    },
    {
      params: 'Utilisation rate',
      'remaining life': '59%',
      'vehicle count': 39
    },
    {
      params: 'Safety record',
      'remaining life': 'upto 5yrs',
      'vehicle count': 39
    },
    {
      params: 'Vehicle age',
      'remaining life': '34%',
      'vehicle count': 39
    }
  ];

  fleetAnalytics = [
    {
      params: 'Battery',
      'remaining life': '9%',
      'vehicle count': 10
    },
    {
      params: 'Engine Oil',
      'remaining life': '20%',
      'vehicle count': 30
    },
    {
      params: 'Tyre',
      'remaining life': '18%',
      'vehicle count': 10
    }
  ];
  lng: any = [];
  lat: any = [];
  rows = [];
  theme: any;
  selectedFleet: any = this.deviceTypeOptions[0];
  currentDistance = 0;
  currentTrips = 0;

  constructor(private campaignDataResourceService: CampaignDataResourceService,
    private deviceController: DeviceControllerService,
    private intercom: IntercomService,
    private dialog: MatDialog) {
    this.selectedDeviceDetails = this.deviceTypeOptions[0]
  }
  onClickYes: Subject<any> = new Subject();
  ngOnInit(): void {
    this.intercom.setSelectedModule('fleet-mgmt');
    this.currentDistance = this.deviceTypeOptions[0].currentDistance;
    this.currentTrips = this.deviceTypeOptions[0].currentTrips;
    this.onClickYes.subscribe(data => {
      console.log('############', data)
    });
    this.rows = this.deviceTypeOptions[0].vehicles;
    this.deviceController.getDeviceListUsingGET()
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
        // this.popupTempRef.nativeElement.style.visibility = 'hidden';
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
        // this.popupTempRef.nativeElement.style.visibility = 'hidden';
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
              value: 64,
            },
            {
              name: 'Configuration',
              value: 30,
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
      this.multi = this.deviceTypeOptions[0].distanceTrips;
      this.multi2 = this.deviceTypeOptions[0].fuelCosts;
      this.multi3 = this.deviceTypeOptions[0].serviceCosts;
    }
  }
  afterSelectingDeviceType(event) {
    this.selectedFleet = event
    console.log(event);
    if (event.fleetName === 'Transportation Fleet 1') {
      this.multi2 = this.deviceTypeOptions[0].fuelCosts;
      this.multi3 = this.deviceTypeOptions[0].serviceCosts;
      this.multi = this.deviceTypeOptions[0].distanceTrips;
      this.rows = this.deviceTypeOptions[0].vehicles;
      this.currentDistance = this.deviceTypeOptions[0].currentDistance;
      this.currentTrips = this.deviceTypeOptions[0].currentTrips;
    } else if (event.fleetName === 'Transportation Fleet 2') {
      this.multi2 = this.deviceTypeOptions[1].fuelCosts;
      this.multi3 = this.deviceTypeOptions[1].serviceCosts;
      this.multi = this.deviceTypeOptions[1].distanceTrips;
      this.rows = this.deviceTypeOptions[1].vehicles;
      this.currentDistance = this.deviceTypeOptions[1].currentDistance;
      this.currentTrips = this.deviceTypeOptions[1].currentTrips;
    } if (event.fleetName === 'Transportation Fleet 3') {
      this.multi2 = this.deviceTypeOptions[2].fuelCosts;
      this.multi3 = this.deviceTypeOptions[2].serviceCosts;
      this.multi = this.deviceTypeOptions[2].distanceTrips;
      this.rows = this.deviceTypeOptions[2].vehicles;
      this.currentDistance = this.deviceTypeOptions[2].currentDistance;
      this.currentTrips = this.deviceTypeOptions[2].currentTrips;
    }
    this.loadMap()
  }

  loadMap() {

    this.map = new Atlas.Map('geoFenceMap', {
      center: [11.267991, 44.514372],
      zoom: 8,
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
      this.map.imageSprite.add('blue-vehicle-icon', 'assets/img/icon/activeVehicle.svg');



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
      // this.rows = this.deviceTypeOptions[0].vehicles;
      //this.selectedDeviceDetails
      // [{
      //   ...this.selectedDeviceDetails
      // }];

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
        if (device.operationalStatus === 'active') {
          iconName = 'blue-vehicle-icon';
          status = 'Faulty';
        } else if (device.operationalStatus === 'available') {
          iconName = 'green-vehicle-icon';
          status = 'Not In Operation';
        } else if (device.operationalStatus === 'not available') {
          iconName = 'grey-vehicle-icon';
          status = 'Disconnected';
        } else {
          iconName = 'orange-vehicle-icon';
          status = 'Healthy';
        }
        const point = new Atlas.Shape(new Atlas.data.Feature(new Atlas.data.Point([longitude, latitude]), {
          id: device.deviceId,
          icon: iconName,
          description: status,
          deviceDetails: device
        }));

        // Add the symbol to the dataSource
        dataSource.add([point]);
      }
    });

    let clusterColor = '#23036A';
    if (this.theme === 'old') {
      clusterColor = '#3F51B5';
    }

    const clusterBubbleLayer = new Atlas.layer.BubbleLayer(dataSource, 'cluster-bubble', {
      radius: 20,
      color: clusterColor,
      strokeWidth: 0,
      filter: ['has', 'point_count'] // Only rendered data points which have a point_count property, which clusters do.
    });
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
      clusterBubbleLayer,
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
    this.map.events.add('mouseover', symbolLayer, function (e: any) {
      // Make sure that the point exists.
      popup.close();
      _this.selectedVehicleLocation = e.shapes[0].data.properties.deviceDetails;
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
        zoom: 5,
        duration: 200,
        type: 'fly'
      });
    }
  }


  getPercent(type: string, returntype?: string) {
    let percent = 0;
    if (type) {
      percent = (this.selectedFleet[type] / this.selectedFleet.total) * 100;
    }
    if (returntype === 'per')
      return percent + '%'
    else
      return percent;
  }
}
