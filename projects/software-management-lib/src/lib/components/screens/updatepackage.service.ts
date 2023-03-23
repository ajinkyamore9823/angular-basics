import { Injectable } from '@angular/core';
import { IntercomService } from 'common-lib';
import {  PackageDataResourceService } from 'api-lib';

@Injectable({
  providedIn: 'root'
})
export class UpdatepackageService {

  constructor(
    private intercom: IntercomService,
    private packageDataResourceService: PackageDataResourceService,
  ) {
  }

  uploadInfo = {
    contentType: "CONFIG",
    target: "DEVICE",
    fileUrl: null,
    applyCampaign: false,
    fileUploadRequestUuid: null,
    jobType: 'CONFIG_BUNDLE_PARSER',
    version: '1',
    packageDataId: null,
    deviceType: '',
    activationDate: null, // from form
    title: '', // from form
    description: '', // from form
    customerId: this.intercom.model && this.intercom.model['selectedCustomer'] && this.intercom.model['selectedCustomer'].customerId,
    blobPath: 'config-manifests/',
    createdOn: new Date(),
    fileType: 'SW_BUNDLE_FILE',
    signingAgent: 'CLIENT_SIGNED',
    targetType: 'DEVICE',
    metaData: null,
    hardwareType: null,
    fileName: '',
    deviceTypeId: 55, //remove
    expiryOn: null
  }
  updatePackage(data) {
    const payload = {
      id: this.uploadInfo.packageDataId,
      metadata: this.uploadInfo.metaData,
      title: this.uploadInfo.title
    };

    this.packageDataResourceService.updatePackageDataUsingPUT(payload as any).subscribe((data: any) => {
      console.log('package update', data);
    });
  }
}
