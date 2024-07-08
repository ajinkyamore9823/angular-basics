import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { Subscription } from 'rxjs';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';

@Component({
  selector: 'lib-default-certificate',
  templateUrl: './default-certificate.component.html',
  styleUrls: ['./default-certificate.component.scss']
})
export class DefaultCertificateComponent implements OnInit {

  @ViewChild('elRootDrop') elRootDrop: any
  @ViewChild('elInterDrop') elInterDrop: any

  rootCertificateOption = []
  selectedCertId: number;
  defaultCertForm: FormGroup;
  intermediateCertificateOption = [];
  selectedInterCertId: number;
  selectedRootName: any;
  selectInterCnName: any;
  selectedCustomerSubscription: Subscription;
  intermediateValue: any;
  constructor(
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService,
    private certificateService: CertificateControllerService,
    private dialog: MatDialog,
    private spinnerService: NgxSpinnerService,
  ) { }

  ngOnInit(): void {
    this.defaultCertForm = new FormGroup({
      defaultCertificateName: new FormControl(null, [Validators.required, Validators.minLength(3),
      Validators.maxLength(64), Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      defaultCA: new FormControl(null, [Validators.required, Validators.minLength(3),
      Validators.maxLength(20), Validators.pattern(/^[a-zA-Z0-9-.]+$/)])

    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.getRootCertificate();
    });
  }

  afterSelectingRootCert(event) {
    this.selectedRootName = ''
    this.selectedRootName = event;

    this.intermediateValue='Select'
    this.getInterMCertificate( this.selectedRootName);
  }

  saveCertificate() {
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let payload = {
      customerId: selectedCustomer.customerId,
      defaultCaPrefix: this.defaultCertForm.value.defaultCA,
      defaultCnName: this.defaultCertForm.value.defaultCertificateName,
      intermediateCnName: this.selectInterCnName,
      rootCnName: this.selectedRootName
    }
    this.spinnerService.show();
    this.certificateService.defaultCertificateUsingPOST(payload).subscribe((res) => {
      if (res) {
        this.spinnerService.hide();
        const dialogRef = this.dialog.open(SuccessPopupComponent, {
          data: {
            action: 'leaf'
          },
          backdropClass: "blur-background"
        });
        this.defaultCertForm.reset();
        this.elRootDrop.resetLabel();
        this.elInterDrop.resetLabel();
      }
    }, (err) => {
      this.spinnerService.hide();
      if (err.status === 400 && err.error.title === 'Certificate Name Already In Use') {
        const dialogRef = this.dialog.open(ErrorPopupComponent, {
          data: {
            title: err.error.title,
            desc : "Certificate with below Name or CA Prefix already in use."
          },
          backdropClass: "blur-background"
        });
      } else {
        const dialogRef = this.dialog.open(ErrorPopupComponent, {
          data: {
            title: "Failed to generate certificate",
            desc : "It was not possible at the moment. Please try again later."
          },
          backdropClass: "blur-background"
        });
      }
    }
    )

  }
  afterSelectingIntrCert(event) {
    this.selectInterCnName = ''
    this.selectInterCnName = event;
    this.intermediateValue = event;

  }
  getRootCertificate() {
    this.rootCertificateOption = []
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate = 'root';
    this.certificateService.fetchCertificateNamesUsingGET(certificate, selectedCustomer.customerId).subscribe((res) => {
      res.certificateNames.forEach((cert) => {
        this.rootCertificateOption.push(cert)
      })
    });

  }
  getInterMCertificate(selectedRootName){
    this.intermediateCertificateOption=[];
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate='intermediate'
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId,selectedRootName).subscribe((res)=>{
      res.certificateNames.forEach((cert)=>{
        this.intermediateCertificateOption.push(cert)
      })
    });
  }
}
