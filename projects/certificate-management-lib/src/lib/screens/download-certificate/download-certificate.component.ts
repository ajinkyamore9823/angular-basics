import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
@Component({
  selector: 'lib-download-certificate',
  templateUrl: './download-certificate.component.html',
  styleUrls: ['./download-certificate.component.scss']
})
export class DownloadCertificateComponent implements OnInit {
  mainContentOptions = {
    tabs: ['Get Certificate']
  };
  activeSlide = 'Get Certificate';
  certificateOption = ['Root' , 'Intermediate', 'Default'];
  selectedCertType: any ;
  selectedCerName: any ;
  isDisabled=true
  contentOptions = {
    
    tab: ['Get Certificate'],
  };
  downloadCertificateForm:FormGroup;
  certificateNameOption=[];
  certName:any;
  selectedCustomerSubscription: Subscription;
  constructor(
    private intercom: IntercomService,
    private certificateService: CertificateControllerService) { }

  ngOnInit(): void {
    this.downloadCertificateForm = new FormGroup({

    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
   
    });
  }

  getCertificateName() {
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.certificateNameOption = [];
    this.certificateService.fetchCertificateNamesUsingGET(this.selectedCertType, selectedCustomer.customerId).subscribe((res) => {
      res.certificateNames.forEach((cert) => {
        this.certificateNameOption.push(cert)
      })
    });
  }

  afterSelectingCertificate(event) {
    this.isDisabled = true;
    this.selectedCerName = '';
    this.certName = '';
    this.selectedCertType = event;
    this.getCertificateName();
  }

  afterSelectingCertificateName(event) {
    this.selectedCerName = event;
    this.certName = event;
    this.isDisabled = false;
  }

  download() {
    this.certificateService.downloadCertificateByNameUsingGET(this.selectedCerName).subscribe((res) => {
      if (res) {
        this.intercom.showToaster('Downloaded Successfully', `Download certificate downloaded successfully`, TOASTER_TYPES.SUCCESS);
      }
    }, (err: any) => {
      this.intercom.showToaster('Failed to download file', 'It was not possible to download this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
    })
  }

}
