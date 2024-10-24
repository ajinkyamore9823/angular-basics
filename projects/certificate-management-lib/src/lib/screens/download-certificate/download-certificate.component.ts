import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CertificateControllerService } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'lib-download-certificate',
  templateUrl: './download-certificate.component.html',
  styleUrls: ['./download-certificate.component.scss']
})
export class DownloadCertificateComponent implements OnInit {
  @ViewChild('elCertType') elCertType: any
  @ViewChild('elCertName') elCertName: any
  getTab = 'CERTIFICATE_MANAGEMENT.DOWNLOAD_CERTIFICATE.GET_CERTIFICATE';
  mainContentOptions = {
    tabs: [this.getTab]
  };
  activeSlide = this.getTab;
  certificateOption = ['Root', 'Intermediate', 'Leaf'];
  selectedCertType: any;
  selectedCerName: any;
  isDisabled = true
  contentOptions = {
    tab: ['Get Certificate'],
  };
  downloadCertificateForm: UntypedFormGroup;
  certificateNameOption = [];
  certName: any;
  selectedCustomerSubscription: Subscription;
  constructor(
    private intercom: IntercomService,
    private certificateService: CertificateControllerService,
    private dialog: MatDialog,
    private translateService:TranslateService
  ) { }

  ngOnInit(): void {
    this.downloadCertificateForm = new UntypedFormGroup({})
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {});
  }

  getCertificateName() {
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.certificateNameOption = [];
    this.certificateService.fetchCertificateNamesUsingGET(this.selectedCertType, selectedCustomer.customerId).subscribe((res) => {
      res.certificateNames.forEach((cert) => {
        this.certificateNameOption.push(cert)
      },(err)=>{
        this.certificateNameOption=[];
      });
    });
  }

  afterSelectingCertificate(event) {
    this.isDisabled = true;
    this.selectedCerName = '';
    this.certName = 'COMMON.SELECT';
    this.selectedCertType = event;
    this.getCertificateName();
  }

  afterSelectingCertificateName(event) {
    this.selectedCerName = event;
    this.certName = event;
    this.isDisabled = false;
  }

  download() {
    this.certificateService.downloadCertificateByNameUsingGET(this.selectedCerName).subscribe((res: any) => {
      if (res) {
        const downloadLink = document.createElement('a');
        downloadLink.href = URL.createObjectURL(res);
        downloadLink.download = `${this.selectedCerName}.pem`; // Specify a filename for the downloaded file
        downloadLink.click();
        this.intercom.showToaster(
          this.translateService.instant('COMMON.SUCCESS'),
          this.translateService.instant('CERTIFICATE_MANAGEMENT.CERTIFICATE_DOWNLOADED'),
          TOASTER_TYPES.SUCCESS
        );
        this.elCertType.resetLabel();
        this.elCertName.resetLabel();
      }
    }, (err: any) => {
      this.intercom.showToaster(
        this.translateService.instant('FAILED_DOWNLOAD_CERTIFICATE'),
        err.error.detail,
        TOASTER_TYPES.ERROR
      );
    })
  }

}
