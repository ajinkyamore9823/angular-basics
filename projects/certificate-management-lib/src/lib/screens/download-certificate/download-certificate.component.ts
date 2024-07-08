import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CertificateControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Subscription } from 'rxjs';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';
@Component({
  selector: 'lib-download-certificate',
  templateUrl: './download-certificate.component.html',
  styleUrls: ['./download-certificate.component.scss']
})
export class DownloadCertificateComponent implements OnInit {
  @ViewChild('elCertType') elCertType: any
  @ViewChild('elCertName') elCertName: any
  mainContentOptions = {
    tabs: ['Get Certificate']
  };
  activeSlide = 'Get Certificate';
  certificateOption = ['Root', 'Intermediate', 'Leaf'];
  selectedCertType: any;
  selectedCerName: any;
  isDisabled = true
  contentOptions = {
    tab: ['Get Certificate'],
  };
  downloadCertificateForm: FormGroup;
  certificateNameOption = [];
  certName: any;
  selectedCustomerSubscription: Subscription;
  constructor(
    private intercom: IntercomService,
    private certificateService: CertificateControllerService,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.downloadCertificateForm = new FormGroup({})
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {});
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
    this.certName = 'Select';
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
        const dialogRef = this.dialog.open(SuccessPopupComponent, {
          data: {
            name: this.selectedCerName,
            action: 'download'
          },
          backdropClass: "blur-background"
        });
        this.elCertType.resetLabel();
        this.elCertName.resetLabel();
      }
    }, (err: any) => {
      const dialogRef = this.dialog.open(ErrorPopupComponent, {
        data: {
          title: "Failed to download file",
          desc : "It was not possible to download this file at the moment. Please try again later."
        },
        backdropClass: "blur-background"
      });
    })
  }

}
